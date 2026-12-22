import { prisma } from '../config/db.js';

export async function listEnrollments(req, res, next) {
  try {
    const enrollments = await prisma.enrollment.findMany({
      include: { student: true, course: true }, orderBy: { enrolledAt: 'desc' }
    });
    res.json({ enrollments });
  } catch (error) { next(error); }
}

export async function createEnrollment(req, res, next) {
  try {
    const enrollment = await prisma.enrollment.create({
      data: { studentId: req.body.studentId, courseId: req.body.courseId },
      include: { student: true, course: true }
    });
    res.status(201).json({ enrollment });
  } catch (error) { next(error); }
}

export async function deleteEnrollment(req, res, next) {
  try { await prisma.enrollment.delete({ where: { id: req.params.id } }); res.status(204).end(); }
  catch (error) { next(error); }
}
