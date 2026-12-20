import mongoose from 'mongoose';
import Settings from '../models/Settings.js';
import { getStore } from '../utils/localStore.js';

// @desc    Get system settings
// @route   GET /api/settings
export const getSettings = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState === 1) {
      let settings = await Settings.findOne({});
      if (!settings) {
        settings = await Settings.create({});
      }
      return res.json({ success: true, settings });
    }

    const store = getStore('settings');
    let list = store.read();
    if (list.length === 0) {
      const def = store.create({
        organizationName: 'BPD Engineering & Construction Consortium',
        portalTagline: 'Plan Better. Design Smarter. Build a Sustainable Future.',
        measurementUnit: 'Metric (m, mm, sq.m)',
        drawingCodePrefix: 'BPD-DWG',
        requireMultiLevelApproval: true,
        defaultDesignCode: 'IS 456:2000 & NBC 2016',
        contactEmail: 'engineering@bpd-portal.com',
        enableAutoNotifications: true,
      });
      list = [def];
    }

    res.json({ success: true, settings: list[0] });
  } catch (err) {
    next(err);
  }
};

// @desc    Update system settings
// @route   PUT /api/settings
export const updateSettings = async (req, res, next) => {
  try {
    const updates = req.body;

    let settings;
    if (mongoose.connection.readyState === 1) {
      settings = await Settings.findOneAndUpdate({}, updates, { new: true, upsert: true });
    } else {
      const store = getStore('settings');
      const list = store.read();
      if (list.length > 0) {
        settings = store.findByIdAndUpdate(list[0]._id, updates);
      } else {
        settings = store.create(updates);
      }
    }

    res.json({
      success: true,
      settings,
      message: 'System settings saved successfully.',
    });
  } catch (err) {
    next(err);
  }
};
