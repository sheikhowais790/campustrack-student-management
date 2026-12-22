import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/db.js';
import { HttpError } from '../utils/httpError.js';

export async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (!user || !user.isActive || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new HttpError(401, 'Email or password is incorrect.');
  }
  const token = jwt.sign({ role: user.role, email: user.email }, process.env.JWT_SECRET, {
    subject: user.id, expiresIn: '8h'
  });
  return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
}
