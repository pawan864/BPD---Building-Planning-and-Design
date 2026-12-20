import express from 'express';
import {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  getDashboardStats,
} from '../controllers/projectController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/dashboard/stats', protect, getDashboardStats);
router.get('/', protect, getProjects);
router.get('/:id', protect, getProjectById);
router.post('/', protect, authorize('ADMIN', 'ARCHITECT', 'CIVIL_ENGINEER'), createProject);
router.put('/:id', protect, authorize('ADMIN', 'ARCHITECT', 'CIVIL_ENGINEER', 'STRUCTURAL_ENGINEER'), updateProject);
router.delete('/:id', protect, authorize('ADMIN'), deleteProject);

export default router;
