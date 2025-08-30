import { Router } from 'express';
import { AuthController } from '../controllers/authController';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router = Router();

// Public routes
router.post('/login', AuthController.login);
router.post('/register', authenticateToken, requireAdmin, AuthController.register);

// Protected routes
router.get('/profile', authenticateToken, AuthController.getProfile);

export default router;
