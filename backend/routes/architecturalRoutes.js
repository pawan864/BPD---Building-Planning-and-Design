import express from 'express';
import { getPlansByProject, savePlan, deletePlan } from '../controllers/architecturalController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/project/:projectId', protect, getPlansByProject);
router.post('/plan', protect, authorize('ADMIN', 'ARCHITECT', 'CIVIL_ENGINEER'), savePlan);
router.delete('/plan/:id', protect, authorize('ADMIN', 'ARCHITECT'), deletePlan);

export default router;
