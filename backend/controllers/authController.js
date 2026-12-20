import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import User from '../models/User.js';
import { getStore } from '../utils/localStore.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'bpd_secret_key_super_secure_2025', {
    expiresIn: '30d',
  });
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide both email and password.' });
    }

    let user = null;
    let isMatch = false;

    if (mongoose.connection.readyState === 1) {
      user = await User.findOne({ email: email.toLowerCase() }).select('+password');
      if (user) {
        isMatch = await user.matchPassword(password);
      }
    }

    if (!user) {
      const userStore = getStore('users');
      const found = userStore.findOne({ email: email.toLowerCase() });
      if (found) {
        user = found;
        isMatch = await bcrypt.compare(password, found.password);
      }
    }

    if (!user || !isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password credentials.' });
    }

    const token = generateToken(user._id);

    const safeUser = {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      title: user.title,
      organization: user.organization,
      licenseNumber: user.licenseNumber,
      phone: user.phone,
      avatar: user.avatar,
      status: user.status,
    };

    res.json({
      success: true,
      token,
      user: safeUser,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Register a new user
// @route   POST /api/auth/register
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role, organization, licenseNumber, phone, title } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide name, email, and password.' });
    }

    let existingUser = null;
    if (mongoose.connection.readyState === 1) {
      existingUser = await User.findOne({ email: email.toLowerCase() });
    } else {
      const userStore = getStore('users');
      existingUser = userStore.findOne({ email: email.toLowerCase() });
    }

    if (existingUser) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists.' });
    }

    let newUser;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    if (mongoose.connection.readyState === 1) {
      newUser = await User.create({
        name,
        email: email.toLowerCase(),
        password,
        role: role || 'ARCHITECT',
        organization: organization || 'BPD Engineering Partner',
        licenseNumber: licenseNumber || 'CE-PENDING',
        phone: phone || '',
        title: title || 'Professional Engineer',
      });
    } else {
      const userStore = getStore('users');
      newUser = userStore.create({
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: role || 'ARCHITECT',
        organization: organization || 'BPD Engineering Partner',
        licenseNumber: licenseNumber || 'CE-PENDING',
        phone: phone || '',
        title: title || 'Professional Engineer',
        status: 'ACTIVE',
        avatar: '',
      });
    }

    const token = generateToken(newUser._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        title: newUser.title,
        organization: newUser.organization,
        licenseNumber: newUser.licenseNumber,
        phone: newUser.phone,
        avatar: newUser.avatar,
        status: newUser.status,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
export const getMe = async (req, res, next) => {
  try {
    res.json({
      success: true,
      user: req.user,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update current user profile
// @route   PUT /api/auth/profile
export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, title, organization, licenseNumber, avatar, password } = req.body;
    const updates = {};
    if (name !== undefined) updates.name = name;
    if (phone !== undefined) updates.phone = phone;
    if (title !== undefined) updates.title = title;
    if (organization !== undefined) updates.organization = organization;
    if (licenseNumber !== undefined) updates.licenseNumber = licenseNumber;
    if (avatar !== undefined) updates.avatar = avatar;

    if (password && password.trim().length >= 6) {
      const salt = await bcrypt.genSalt(10);
      updates.password = await bcrypt.hash(password, salt);
    }

    let updatedUser = null;
    if (mongoose.connection.readyState === 1) {
      updatedUser = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
    } else {
      const userStore = getStore('users');
      updatedUser = userStore.findByIdAndUpdate(req.user._id, updates);
      if (updatedUser) {
        delete updatedUser.password;
      }
    }

    res.json({
      success: true,
      user: updatedUser,
      message: 'Profile updated successfully.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all users (directory)
// @route   GET /api/users
export const getAllUsers = async (req, res, next) => {
  try {
    let users = [];
    if (mongoose.connection.readyState === 1) {
      users = await User.find({}).select('-password').sort({ createdAt: -1 });
    } else {
      const userStore = getStore('users');
      users = userStore.read().map(({ password, ...u }) => u);
    }

    res.json({
      success: true,
      count: users.length,
      users,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update a user's role (Admin only)
// @route   PUT /api/users/:id/role
export const updateUserRole = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role } = req.body;
    const validRoles = ['ADMIN', 'ARCHITECT', 'CIVIL_ENGINEER', 'STRUCTURAL_ENGINEER', 'APPROVER', 'CLIENT'];

    if (!validRoles.includes(role)) {
      return res.status(400).json({ success: false, message: `Invalid role. Allowed: ${validRoles.join(', ')}` });
    }

    let updatedUser = null;
    if (mongoose.connection.readyState === 1) {
      updatedUser = await User.findByIdAndUpdate(id, { role }, { new: true }).select('-password');
    } else {
      const userStore = getStore('users');
      updatedUser = userStore.findByIdAndUpdate(id, { role });
      if (updatedUser) delete updatedUser.password;
    }

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    res.json({ success: true, user: updatedUser, message: `User role updated to ${role}.` });
  } catch (err) {
    next(err);
  }
};

// @desc    Update a user's active/inactive status (Admin only)
// @route   PUT /api/users/:id/status
export const updateUserStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['ACTIVE', 'INACTIVE'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Status must be ACTIVE or INACTIVE.' });
    }

    if (String(id) === String(req.user._id) && status === 'INACTIVE') {
      return res.status(400).json({ success: false, message: 'You cannot deactivate your own admin account.' });
    }

    let updatedUser = null;
    if (mongoose.connection.readyState === 1) {
      updatedUser = await User.findByIdAndUpdate(id, { status }, { new: true }).select('-password');
    } else {
      const userStore = getStore('users');
      updatedUser = userStore.findByIdAndUpdate(id, { status });
      if (updatedUser) delete updatedUser.password;
    }

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    res.json({ success: true, user: updatedUser, message: `User status updated to ${status}.` });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete a user (Admin only)
// @route   DELETE /api/users/:id
export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (String(id) === String(req.user._id)) {
      return res.status(400).json({ success: false, message: 'You cannot delete your own admin account.' });
    }

    let deleted = null;
    if (mongoose.connection.readyState === 1) {
      deleted = await User.findByIdAndDelete(id);
    } else {
      deleted = getStore('users').findByIdAndDelete(id);
    }

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    res.json({ success: true, message: 'User account deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
