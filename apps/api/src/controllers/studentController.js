import { prisma } from '../config/db.js';
import { parsePagination, toPage } from '../utils/pagination.js';

export async function listStudents(req, res, next) {
  try {
    const { page, limit, skip } = parsePagination(req.query);
    const search = String(req.query.search ?? '').trim();
    const where = search ? { OR: [
      { firstName: { contains: search, mode: 'insensitive' } },
      { lastName: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
      { studentCode: { contains: search, mode: 'insensitive' } }
    ] } : {};
    const [items, total] = await Promise.all([
      prisma.student.findMany({ where, skip, take: limit, orderBy: [{ lastName: 'asc' }, { firstName: 'asc' }] }),
      prisma.student.count({ where })
    ]);
    res.json(toPage(items, total, page, limit));
  } catch (error) { next(error); }
}

export async function getStudent(req, res, next) {
  try {
    const student = await prisma.student.findUnique({ where: { id: req.params.id }, include: { enrollments: { include: { course: true } } } });
    if (!student) return res.status(404).json({ error: 'Student not found.' });
    return res.json({ student });
  } catch (error) { return next(error); }
}

export async function createStudent(req, res, next) {
  try { res.status(201).json({ student: await prisma.student.create({ data: req.body }) }); }
  catch (error) { next(error); }
}

export async function updateStudent(req, res, next) {
  try { res.json({ student: await prisma.student.update({ where: { id: req.params.id }, data: req.body }) }); }
  catch (error) { next(error); }
}

export async function deactivateStudent(req, res, next) {
  try { res.json({ student: await prisma.student.update({ where: { id: req.params.id }, data: { isActive: false } }) }); }
  catch (error) { next(error); }
}


export async function activateStudent(req, res, next) {
  try {
    res.json({
      student: await prisma.student.update({
        where: { id: req.params.id },
        data: { isActive: true }
      })
    });
  } catch (error) {
    next(error);
  }
}
