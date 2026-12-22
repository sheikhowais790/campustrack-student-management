import { Router } from 'express';
import { z } from 'zod';
import { loginController, meController } from '../controllers/authController.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
const loginSchema = z.object({ email: z.string().email().max(254), password: z.string().min(1).max(128) });
router.post('/login', validate(loginSchema), loginController);
router.get('/me', requireAuth, meController);
export default router;
