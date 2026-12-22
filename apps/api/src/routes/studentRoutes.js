import { Router } from 'express';
import { z } from 'zod';

import {
  createStudent,
  deactivateStudent,
  activateStudent,
  getStudent,
  listStudents,
  updateStudent
} from '../controllers/studentController.js';

import { allowRoles, requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
const createSchema = z.object({
  studentCode: z.string().trim().min(2).max(30), firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80), email: z.string().email().max(254),
  phone: z.string().trim().max(30).optional().nullable(), className: z.string().trim().min(1).max(80)
});
const updateSchema = createSchema.partial().refine((value) => Object.keys(value).length > 0, 'Provide at least one field to update.');
router.use(requireAuth);

router.get('/', listStudents);
router.get('/:id', getStudent);

router.post('/', allowRoles('ADMIN', 'TEACHER'), validate(createSchema), createStudent);

router.put('/:id', allowRoles('ADMIN', 'TEACHER'), validate(updateSchema), updateStudent);

// Deactivate student
router.delete('/:id', allowRoles('ADMIN'), deactivateStudent);

// Activate student
router.patch('/:id/activate', allowRoles('ADMIN'), activateStudent);

export default router;