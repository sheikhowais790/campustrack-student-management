# CampusTrack — Student Management System

A full-stack demo application and deliberately well-separated codebase for exploring an AI coding assistant such as Code0. It includes student records, course catalog, enrollments, attendance, dashboard metrics, authentication, role-based authorization, validation, pagination, seed data, API tests and Docker deployment configuration.

> **Important:** This is an assessment/demo starter, not a production-certified student information system. Do not enter real student records or sensitive personal data. Before public deployment, change all credentials and secrets, configure a real production database, restrict CORS, enable TLS at the host, and review privacy/security requirements applicable to your institution.

## Technology

- Frontend: React 18, Vite, React Router, Axios
- Backend: Node.js 20+, Express, Zod, JWT, bcrypt
- Database: PostgreSQL, Prisma ORM
- Tests: Node's built-in test runner
- Deployment: Docker and Docker Compose

## Features

- Admin login and role-aware API permissions (`ADMIN`, `TEACHER`, `STUDENT`)
- Dashboard totals and recently added students
- Student listing, search, pagination, create, update API and soft deactivation
- Course listing, create/update/delete API
- Student-course enrollment with duplicate prevention at the database layer
- Attendance create/update by student + course + date, with `PRESENT`, `ABSENT`, `LATE`, `EXCUSED`
- Input validation, centralized API error handling, login rate limiting and basic security headers
- Repeatable seed script with demo records

## Requirements

- Node.js 20 or newer and npm 10 or newer
- PostgreSQL 14+ (or Docker Desktop / Docker Engine with Compose)

## Quick start with Docker (recommended)

1. Copy `.env.example` to `.env` and replace `JWT_SECRET` with a long random value. For a local-only demo, the compose file contains development database defaults.
2. Start the application and database:

   ```bash
   docker compose up --build -d
   ```

3. Create the demo administrator and sample records:

   ```bash
   docker compose exec app npm run db:seed -w @campustrack/api
   ```

4. Open `http://localhost:4000`.
5. Demo login (local demo only): `admin@campustrack.local` / `ChangeMe123!` unless overridden by `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` in `.env`.
6. Check API health at `http://localhost:4000/api/health`.

Stop the stack with `docker compose down`. Remove local database data only with `docker compose down -v`.

## Run without Docker

1. Create a PostgreSQL database named `campustrack`.
2. Copy `.env.example` to `.env` and set `DATABASE_URL` and a secure `JWT_SECRET`.
3. Install dependencies and generate the Prisma client:

   ```bash
   npm install
   npm run db:generate
   npm run db:migrate:deploy
   npm run db:seed
   ```

   The initial migration is committed in `apps/api/prisma/migrations`.
4. Start frontend and backend in development mode:

   ```bash
   npm run dev
   ```

   Web app: `http://localhost:5173`; API: `http://localhost:4000`.

## Tests and checks

```bash
npm test
npm run db:generate
npm run build
```

A GitHub Actions workflow at `.github/workflows/ci.yml` runs the unit tests, Prisma client generation and frontend build on pushes and pull requests to `main`.

The committed automated tests cover pagination defaults, clamping and offset calculation, and pagination metadata. The UI and API also need end-to-end verification against a running PostgreSQL instance. Do not describe unexecuted manual test cases as passed.

## API overview

All routes except health and login require a bearer token unless noted.

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | `/api/health` | Health check | Public |
| POST | `/api/auth/login` | Issue JWT | Public |
| GET | `/api/auth/me` | Current user | Authenticated |
| GET | `/api/dashboard` | Dashboard metrics | Authenticated |
| GET | `/api/students?search=&page=&limit=` | Search and page students | Authenticated |
| GET | `/api/students/:id` | Student detail and enrollments | Authenticated |
| POST | `/api/students` | Create student | Admin, Teacher |
| PUT | `/api/students/:id` | Update student | Admin, Teacher |
| DELETE | `/api/students/:id` | Soft-deactivate student | Admin |
| GET | `/api/courses` | Course list and enrollment counts | Authenticated |
| POST/PUT | `/api/courses[/:id]` | Create/update course | Admin, Teacher |
| DELETE | `/api/courses/:id` | Delete course | Admin |
| GET/POST | `/api/enrollments` | List/create enrollment | Authenticated / Admin, Teacher |
| DELETE | `/api/enrollments/:id` | Remove enrollment | Admin |
| GET/POST | `/api/attendance` | List/upsert attendance | Authenticated / Admin, Teacher |

## Code0 exploration prompts

Use Code0 on this repository and independently compare its answers with the source files. These are useful prompts for the Frigga Cloud assessment:

1. “Map the application architecture from the Vite entry point to the Express API. Name the key files and describe the request flow.”
2. “Trace login from `Login.jsx` through `AuthContext`, the Axios client, the auth route, controller and service. Where is the JWT created and stored?”
3. “Explain how `requireAuth` and `allowRoles` work together. Which student operations are restricted to administrators?”
4. “Trace an attendance save from the form to the Prisma upsert. What composite key prevents duplicate records?”
5. “Find all places where pagination parameters are parsed and explain how `parsePagination` handles invalid values.”
6. “What happens when a request fails validation? Trace the Zod schema, validation middleware, `HttpError` and error handler.”
7. “Compare the Prisma schema and initial SQL migration. Check whether relations, indexes and unique constraints align.”
8. “What happens after a 401 response in the frontend? Which state and browser storage values change?”
9. “Identify potential security risks in the demo deployment configuration. Separate confirmed code behaviour from recommendations.”
10. Ask the same architecture or auth question twice, then ask a follow-up about a specific file; compare answers against source.

## Deployment notes

The Docker image builds the frontend, serves it from Express, runs committed Prisma migrations at container startup, and expects a PostgreSQL database supplied by the hosting provider. For a cloud host, provision PostgreSQL and configure these environment variables:

- `DATABASE_URL` — provider's PostgreSQL connection string (include SSL options if required by provider)
- `JWT_SECRET` — a unique, high-entropy secret; never commit it
- `NODE_ENV=production`
- `PORT` — supplied by the host where required (the image defaults to 4000)
- `CLIENT_ORIGIN` — the exact public origin(s) allowed to call the API; use comma-separated origins if needed
- `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` — used only when running the seed script

Build from the repository root using the included `Dockerfile`. The container starts by running `prisma migrate deploy`, then starts the Express server. After the first deployment, run the seed command once using the host's one-off command facility:

```bash
npm run db:seed -w @campustrack/api
```

Do not expose the database publicly. Keep secrets in the hosting provider's environment-variable manager. Test `/api/health` after deployment. Hosting providers differ, so configure the service's port, health check and database network access according to that provider's current instructions.

## Suggested next QA steps

- Run the app, record actual versions and environment details, and capture screenshots.
- Execute positive and negative workflows for login, student search/create, course create, duplicate enrollment and attendance upsert.
- Test role restrictions using actual accounts/tokens for each role (the seed script creates only the admin account).
- Verify every Code0 claim against source and database behaviour; report only reproducible Code0 defects as bugs.
