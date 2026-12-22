import { Router } from 'express';
import { z } from 'zod';
import { createCourse, deleteCourse, listCourses, updateCourse } from '../controllers/courseController.js';
import { allowRoles, requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
const courseSchema = z.object({
  courseCode: z.string().trim().min(2).max(20), title: z.string().trim().min(2).max(120),
  description: z.string().max(1000).optional().nullable(), instructor: z.string().trim().min(2).max(100),
  credits: z.number().int().min(1).max(12).default(3)
});
const updateSchema = courseSchema.partial().refine((value) => Object.keys(value).length > 0, 'Provide at least one field to update.');
router.use(requireAuth);
router.get('/', listCourses);
router.post('/', allowRoles('ADMIN', 'TEACHER'), validate(courseSchema), createCourse);
router.put('/:id', allowRoles('ADMIN', 'TEACHER'), validate(updateSchema), updateCourse);
router.delete('/:id', allowRoles('ADMIN'), deleteCourse);
export default router;
