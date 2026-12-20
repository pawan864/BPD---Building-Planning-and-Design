import mongoose from 'mongoose';
import Comment from '../models/Comment.js';
import Task from '../models/Task.js';
import Notification from '../models/Notification.js';
import { getStore } from '../utils/localStore.js';

// @desc    Get comments for a project
// @route   GET /api/collaboration/comments/:projectId
export const getComments = async (req, res, next) => {
  try {
    const { projectId } = req.params;

    if (mongoose.connection.readyState === 1) {
      const comments = await Comment.find({ project: projectId })
        .populate('user', 'name role avatar title')
        .sort({ createdAt: -1 });
      return res.json({ success: true, count: comments.length, comments });
    }

    const store = getStore('comments');
    const userStore = getStore('users');
    const comments = store.find((c) => String(c.project) === String(projectId));

    const populated = comments.map((c) => {
      const u = userStore.findById(c.user);
      return {
        ...c,
        user: u ? { _id: u._id, name: u.name, role: u.role, avatar: u.avatar, title: u.title } : null,
      };
    });

    res.json({ success: true, count: populated.length, comments: populated });
  } catch (err) {
    next(err);
  }
};

// @desc    Add comment to project discussion
// @route   POST /api/collaboration/comments
export const addComment = async (req, res, next) => {
  try {
    const { projectId, content, category, attachmentUrl } = req.body;

    if (!content) {
      return res.status(400).json({ success: false, message: 'Comment content is required.' });
    }

    const commentData = {
      project: projectId,
      user: req.user?._id,
      content,
      category: category || 'General',
      attachmentUrl: attachmentUrl || '',
    };

    let newComment;
    if (mongoose.connection.readyState === 1) {
      newComment = await Comment.create(commentData);
      await newComment.populate('user', 'name role avatar title');
    } else {
      const store = getStore('comments');
      newComment = store.create(commentData);
      newComment.user = {
        _id: req.user?._id,
        name: req.user?.name,
        role: req.user?.role,
        avatar: req.user?.avatar,
        title: req.user?.title,
      };
    }

    res.status(201).json({
      success: true,
      comment: newComment,
      message: 'Comment posted to discussion thread.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get tasks for a project
// @route   GET /api/collaboration/tasks/:projectId
export const getTasks = async (req, res, next) => {
  try {
    const { projectId } = req.params;

    if (mongoose.connection.readyState === 1) {
      const tasks = await Task.find({ project: projectId })
        .populate('assignedTo', 'name role avatar')
        .populate('assignedBy', 'name role')
        .sort({ dueDate: 1 });
      return res.json({ success: true, count: tasks.length, tasks });
    }

    const store = getStore('tasks');
    const userStore = getStore('users');
    const tasks = store.find((t) => String(t.project) === String(projectId));

    const populated = tasks.map((t) => {
      const toUser = userStore.findById(t.assignedTo);
      const byUser = userStore.findById(t.assignedBy);
      return {
        ...t,
        assignedTo: toUser ? { _id: toUser._id, name: toUser.name, role: toUser.role, avatar: toUser.avatar } : null,
        assignedBy: byUser ? { _id: byUser._id, name: byUser.name, role: byUser.role } : null,
      };
    });

    res.json({ success: true, count: populated.length, tasks: populated });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new task assignment
// @route   POST /api/collaboration/tasks
export const createTask = async (req, res, next) => {
  try {
    const { projectId, title, description, assignedTo, priority, dueDate } = req.body;

    const taskData = {
      project: projectId,
      title,
      description,
      assignedTo,
      assignedBy: req.user?._id,
      priority: priority || 'Medium',
      status: 'To Do',
      dueDate: dueDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    };

    let newTask;
    if (mongoose.connection.readyState === 1) {
      newTask = await Task.create(taskData);
      await newTask.populate('assignedTo', 'name role avatar');

      // Create notification
      await Notification.create({
        recipient: assignedTo,
        sender: req.user?._id,
        title: 'New Engineering Task Assigned',
        message: `You were assigned: ${title}`,
        type: 'PROJECT_ASSIGNMENT',
        link: `/projects/${projectId}`,
      });
    } else {
      const store = getStore('tasks');
      newTask = store.create(taskData);
      const userStore = getStore('users');
      const u = userStore.findById(assignedTo);
      newTask.assignedTo = u ? { _id: u._id, name: u.name, role: u.role, avatar: u.avatar } : null;

      getStore('notifications').create({
        recipient: assignedTo,
        sender: req.user?._id,
        title: 'New Engineering Task Assigned',
        message: `You were assigned: ${title}`,
        type: 'PROJECT_ASSIGNMENT',
        link: `/projects/${projectId}`,
        isRead: false,
      });
    }

    res.status(201).json({
      success: true,
      task: newTask,
      message: 'Task assigned successfully.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update task status
// @route   PUT /api/collaboration/tasks/:id
export const updateTaskStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    let updated;
    if (mongoose.connection.readyState === 1) {
      updated = await Task.findByIdAndUpdate(id, { status }, { new: true });
    } else {
      updated = getStore('tasks').findByIdAndUpdate(id, { status });
    }

    res.json({ success: true, task: updated, message: 'Task status updated.' });
  } catch (err) {
    next(err);
  }
};
