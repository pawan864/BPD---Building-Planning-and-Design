import express from 'express';
import { getAnalyticsData } from '../controllers/reportController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/analytics', protect, getAnalyticsData);

export default router;
