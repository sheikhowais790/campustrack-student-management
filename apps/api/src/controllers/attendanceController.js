import { prisma } from '../config/db.js';
import { parseDateOnly } from '../utils/dateOnly.js';

export async function listAttendance(req, res, next) {
  try {
    const where = {};
    if (req.query.courseId) where.courseId = String(req.query.courseId);
    if (req.query.studentId) where.studentId = String(req.query.studentId);
    if (req.query.date) {
      const date = parseDateOnly(String(req.query.date));
      if (!date) return res.status(400).json({ error: 'date must be a valid calendar date in YYYY-MM-DD format.' });
      where.date = date;
    }
    const records = await prisma.attendance.findMany({ where, include: { student: true, course: true }, orderBy: { date: 'desc' } });
    res.json({ attendance: records });
  } catch (error) { next(error); }
}

export async function upsertAttendance(req, res, next) {
  try {
    const date = parseDateOnly(req.body.date);
    if (!date) return res.status(400).json({ error: 'date must be a valid calendar date in YYYY-MM-DD format.' });
    const attendance = await prisma.attendance.upsert({
      where: { studentId_courseId_date: { studentId: req.body.studentId, courseId: req.body.courseId, date } },
      create: { studentId: req.body.studentId, courseId: req.body.courseId, date, status: req.body.status, note: req.body.note },
      update: { status: req.body.status, note: req.body.note },
      include: { student: true, course: true }
    });
    res.status(200).json({ attendance });
  } catch (error) { next(error); }
}
