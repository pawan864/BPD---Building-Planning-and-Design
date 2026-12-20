import express from 'express';
import {
  getApprovals,
  createApproval,
  processApprovalAction,
} from '../controllers/approvalController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getApprovals);
router.post('/', protect, authorize('ADMIN', 'ARCHITECT', 'CIVIL_ENGINEER'), createApproval);
router.put('/:id/action', protect, processApprovalAction);

export default router;
