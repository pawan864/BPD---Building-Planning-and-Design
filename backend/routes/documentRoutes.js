import express from 'express';
import {
  getDocumentsByProject,
  uploadDocument,
  updateDocument,
  deleteDocument,
} from '../controllers/documentController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/project/:projectId', protect, getDocumentsByProject);
router.post('/upload', protect, upload.single('file'), uploadDocument);
router.put('/:id', protect, authorize('ADMIN', 'ARCHITECT', 'CIVIL_ENGINEER', 'STRUCTURAL_ENGINEER'), updateDocument);
router.delete('/:id', protect, authorize('ADMIN', 'ARCHITECT'), deleteDocument);

export default router;
