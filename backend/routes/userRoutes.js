import express from 'express';
import {
  getAllUsers,
  updateUserRole,
  updateUserStatus,
  deleteUser,
} from '../controllers/authController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getAllUsers);
router.put('/:id/role', protect, authorize('ADMIN'), updateUserRole);
router.put('/:id/status', protect, authorize('ADMIN'), updateUserStatus);
router.delete('/:id', protect, authorize('ADMIN'), deleteUser);

export default router;
