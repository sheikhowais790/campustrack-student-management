import { prisma } from '../config/db.js';
import { login } from '../services/authService.js';

export async function loginController(req, res, next) {
  try { res.json(await login(req.body)); } catch (error) { next(error); }
}

export async function meController(req, res, next) {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id }, select: { id: true, name: true, email: true, role: true, isActive: true } });
    if (!user?.isActive) return res.status(401).json({ error: 'User account is inactive.' });
    return res.json({ user });
  } catch (error) { return next(error); }
}
