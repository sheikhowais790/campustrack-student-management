import '../src/config/env.js';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = (process.env.SEED_ADMIN_EMAIL || 'admin@campustrack.local').toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'ChangeMe123!';
  const passwordHash = await bcrypt.hash(adminPassword, 12);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: 'CampusTrack Administrator', passwordHash, role: 'ADMIN', isActive: true },
    create: { name: 'CampusTrack Administrator', email: adminEmail, passwordHash, role: 'ADMIN' }
  });

  const studentsData = [
    { studentCode: 'STU-1001', firstName: 'Aarav', lastName: 'Sharma', email: 'aarav.sharma@example.test', className: 'BCA - Year 2', phone: '9000000001' },
    { studentCode: 'STU-1002', firstName: 'Maya', lastName: 'Patel', email: 'maya.patel@example.test', className: 'BCA - Year 2', phone: '9000000002' },
    { studentCode: 'STU-1003', firstName: 'Ishaan', lastName: 'Khan', email: 'ishaan.khan@example.test', className: 'BSc IT - Year 1', phone: '9000000003' },
    { studentCode: 'STU-1004', firstName: 'Sara', lastName: 'Desai', email: 'sara.desai@example.test', className: 'BSc IT - Year 1', phone: '9000000004' },
    { studentCode: 'STU-1005', firstName: 'Kabir', lastName: 'Joshi', email: 'kabir.joshi@example.test', className: 'BCA - Year 3', phone: '9000000005' }
  ];
  for (const student of studentsData) {
    await prisma.student.upsert({ where: { studentCode: student.studentCode }, update: student, create: student });
  }

  const coursesData = [
    { courseCode: 'CS-201', title: 'Data Structures', instructor: 'Dr. N. Mehta', description: 'Core data structures and algorithm analysis.', credits: 4 },
    { courseCode: 'CS-202', title: 'Database Systems', instructor: 'Prof. R. Kulkarni', description: 'Relational databases, SQL and data modeling.', credits: 3 },
    { courseCode: 'CS-203', title: 'Web Development', instructor: 'Ms. P. Shah', description: 'Modern frontend and backend application development.', credits: 4 }
  ];
  for (const course of coursesData) {
    await prisma.course.upsert({ where: { courseCode: course.courseCode }, update: course, create: course });
  }

  const students = await prisma.student.findMany({ where: { studentCode: { in: studentsData.map((s) => s.studentCode) } } });
  const courses = await prisma.course.findMany({ where: { courseCode: { in: coursesData.map((c) => c.courseCode) } } });
  for (const [index, student] of students.entries()) {
    for (const course of courses.slice(0, index % 2 === 0 ? 3 : 2)) {
      await prisma.enrollment.upsert({
        where: { studentId_courseId: { studentId: student.id, courseId: course.id } },
        update: {}, create: { studentId: student.id, courseId: course.id }
      });
    }
  }
  console.log(`Seed complete. Admin login: ${adminEmail}`);
  console.log('For local demo only, the default password is ChangeMe123! unless overridden in .env.');
}

main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
