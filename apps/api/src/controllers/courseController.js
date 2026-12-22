import { prisma } from '../config/db.js';

export async function listCourses(req, res, next) {
  try {
    const courses = await prisma.course.findMany({
      include: { _count: { select: { enrollments: true } } }, orderBy: { courseCode: 'asc' }
    });
    res.json({ courses });
  } catch (error) { next(error); }
}

export async function createCourse(req, res, next) {
  try { res.status(201).json({ course: await prisma.course.create({ data: req.body }) }); }
  catch (error) { next(error); }
}

export async function updateCourse(req, res, next) {
  try { res.json({ course: await prisma.course.update({ where: { id: req.params.id }, data: req.body }) }); }
  catch (error) { next(error); }
}

export async function deleteCourse(req, res, next) {
  try { await prisma.course.delete({ where: { id: req.params.id } }); res.status(204).end(); }
  catch (error) { next(error); }
}
