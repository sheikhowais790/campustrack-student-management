import { Router } from 'express';
import { z } from 'zod';
import { createEnrollment, deleteEnrollment, listEnrollments } from '../controllers/enrollmentController.js';
import { allowRoles, requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
const enrollmentSchema = z.object({ studentId: z.string().min(1), courseId: z.string().min(1) });
router.use(requireAuth);
router.get('/', listEnrollments);
router.post('/', allowRoles('ADMIN', 'TEACHER'), validate(enrollmentSchema), createEnrollment);
router.delete('/:id', allowRoles('ADMIN'), deleteEnrollment);
export default router;
