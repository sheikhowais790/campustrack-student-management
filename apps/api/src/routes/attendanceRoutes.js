import { Router } from 'express';
import { z } from 'zod';
import { listAttendance, upsertAttendance } from '../controllers/attendanceController.js';
import { allowRoles, requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
const attendanceSchema = z.object({
  studentId: z.string().min(1), courseId: z.string().min(1), date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  status: z.enum(['PRESENT', 'ABSENT', 'LATE', 'EXCUSED']), note: z.string().max(500).optional().nullable()
});
router.use(requireAuth);
router.get('/', listAttendance);
router.post('/', allowRoles('ADMIN', 'TEACHER'), validate(attendanceSchema), upsertAttendance);
export default router;
