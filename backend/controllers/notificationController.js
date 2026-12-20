import mongoose from 'mongoose';
import Notification from '../models/Notification.js';
import { getStore } from '../utils/localStore.js';

// @desc    Get user notifications
// @route   GET /api/notifications
export const getNotifications = async (req, res, next) => {
  try {
    const userId = req.user?._id;

    if (mongoose.connection.readyState === 1) {
      const notifications = await Notification.find({
        $or: [{ recipient: userId }, { recipient: { $exists: false } }],
      })
        .sort({ createdAt: -1 })
        .limit(25);
      return res.json({ success: true, count: notifications.length, notifications });
    }

    const store = getStore('notifications');
    const list = store.find((n) => !n.recipient || String(n.recipient) === String(userId));
    res.json({ success: true, count: list.length, notifications: list });
  } catch (err) {
    next(err);
  }
};

// @desc    Mark notification as read
// @route   PUT /api/notifications/:id/read
export const markAsRead = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (id === 'all') {
      if (mongoose.connection.readyState === 1) {
        await Notification.updateMany({ recipient: req.user?._id }, { isRead: true });
      } else {
        const store = getStore('notifications');
        const list = store.read().map((n) => ({ ...n, isRead: true }));
        store.write(list);
      }
      return res.json({ success: true, message: 'All notifications marked as read.' });
    }

    if (mongoose.connection.readyState === 1) {
      await Notification.findByIdAndUpdate(id, { isRead: true });
    } else {
      getStore('notifications').findByIdAndUpdate(id, { isRead: true });
    }

    res.json({ success: true, message: 'Notification marked as read.' });
  } catch (err) {
    next(err);
  }
};
