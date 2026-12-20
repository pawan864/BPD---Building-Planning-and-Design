import express from 'express';
import {
  getStructuralDesignByProject,
  updateStructuralDesign,
  addAnalysisReport,
  addEngineeringReview,
} from '../controllers/structuralController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/project/:projectId', protect, getStructuralDesignByProject);
router.put('/project/:projectId', protect, authorize('ADMIN', 'STRUCTURAL_ENGINEER', 'CIVIL_ENGINEER'), updateStructuralDesign);
router.post('/project/:projectId/analysis', protect, authorize('ADMIN', 'STRUCTURAL_ENGINEER'), addAnalysisReport);
router.post('/project/:projectId/review', protect, authorize('ADMIN', 'STRUCTURAL_ENGINEER', 'CIVIL_ENGINEER'), addEngineeringReview);

export default router;
