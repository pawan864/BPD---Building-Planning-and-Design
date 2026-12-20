import express from 'express';
import {
  getComments,
  addComment,
  getTasks,
  createTask,
  updateTaskStatus,
} from '../controllers/collaborationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/comments/:projectId', protect, getComments);
router.post('/comments', protect, addComment);
router.get('/tasks/:projectId', protect, getTasks);
router.post('/tasks', protect, createTask);
router.put('/tasks/:id', protect, updateTaskStatus);

export default router;
