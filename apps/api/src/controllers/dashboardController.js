import { prisma } from '../config/db.js';

export async function getDashboard(req, res, next) {
  try {
    const [students, activeStudents, courses, enrollments, attendanceToday] = await Promise.all([
      prisma.student.count(), prisma.student.count({ where: { isActive: true } }),
      prisma.course.count(), prisma.enrollment.count(),
      prisma.attendance.count({ where: { date: new Date(new Date().toISOString().slice(0, 10)) } })
    ]);
    const recentStudents = await prisma.student.findMany({ take: 5, orderBy: { createdAt: 'desc' } });
    res.json({ stats: { students, activeStudents, courses, enrollments, attendanceToday }, recentStudents });
  } catch (error) { next(error); }
}
