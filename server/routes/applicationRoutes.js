import { Router } from 'express';
import {
  createApplication,
  deleteApplication,
  getApplicationById,
  getApplications,
  getApplicationStats,
  updateApplication,
} from '../controllers/applicationController.js';
import {
  validateCreateApplication,
  validateObjectId,
  validateQueryParams,
  validateUpdateApplication,
} from '../middleware/validateApplication.js';

const router = Router();

// Register /stats BEFORE /:id so Express does not treat "stats" as an ObjectId
router.get('/stats', getApplicationStats);

router
  .route('/')
  .get(validateQueryParams, getApplications)
  .post(validateCreateApplication, createApplication);

router
  .route('/:id')
  .get(validateObjectId, getApplicationById)
  .put(validateObjectId, validateUpdateApplication, updateApplication)
  .delete(validateObjectId, deleteApplication);

export default router;
