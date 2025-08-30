import { Router } from 'express';
import { SyncController } from '../controllers/syncController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// All sync routes require authentication
router.use(authenticateToken);

// Sync endpoints
router.post('/sync', SyncController.sync);
router.post('/resolve-conflict', SyncController.resolveConflict);
router.get('/status', SyncController.getSyncStatus);

export default router;
