import './config/env.js';
import app from './app.js';
import { prisma } from './config/db.js';

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET must be set to a random value of at least 32 characters.');
}
const port = Number(process.env.PORT || 4000);
const server = app.listen(port, () => console.log(`CampusTrack API listening on port ${port}`));

async function shutdown(signal) {
  console.log(`${signal} received; shutting down CampusTrack.`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
