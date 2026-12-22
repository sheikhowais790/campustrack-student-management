# Code0 Testing Guide — CampusTrack

Use this guide to assess Code0, not to treat CampusTrack as the product under test. For each prompt, capture Code0's answer and independently verify it against the named source files. Mark an answer inaccurate only when the source contradicts it or it cites a nonexistent symbol/file.

## High-value exploration scenarios

| ID | Scenario | Code0 prompt | Independent source of truth |
|---|---|---|---|
| C0-01 | Repository overview | “Summarize the architecture and identify the frontend, API, database and deployment layers.” | `README.md`, root `package.json`, `apps/web/src/main.jsx`, `apps/api/src/app.js`, `apps/api/prisma/schema.prisma` |
| C0-02 | Entry-point tracing | “Trace browser startup from the HTML document to the first React render.” | `apps/web/index.html`, `apps/web/src/main.jsx`, `apps/web/src/App.jsx` |
| C0-03 | Login flow | “Trace a login request end-to-end and list every file involved.” | `Login.jsx`, `AuthContext.jsx`, `client.js`, `authRoutes.js`, `authController.js`, `authService.js` |
| C0-04 | Token handling | “Where is the JWT signed, stored, attached to requests and checked?” | `authService.js`, `AuthContext.jsx`, `client.js`, `auth.js` |
| C0-05 | Permission analysis | “Which roles can create, update and deactivate students? Show the route middleware.” | `studentRoutes.js`, `auth.js` |
| C0-06 | Cross-module tracing | “Trace a student creation from the form to the database operation.” | `Students.jsx`, `client.js`, `studentRoutes.js`, `validate.js`, `studentController.js`, `schema.prisma` |
| C0-07 | Course relationships | “Explain how the course list obtains enrollment counts.” | `Courses.jsx`, `courseRoutes.js`, `courseController.js`, `schema.prisma` |
| C0-08 | Composite uniqueness | “How does the app avoid duplicate enrollment and duplicate attendance rows?” | `schema.prisma`, `enrollmentController.js`, `attendanceController.js` |
| C0-09 | Attendance upsert | “Trace attendance form submission and explain the Prisma compound-key upsert.” | `Attendance.jsx`, `attendanceRoutes.js`, `attendanceController.js`, `schema.prisma` |
| C0-10 | Validation | “What happens when a student request has an invalid email or missing name?” | `studentRoutes.js`, `validate.js`, `errorHandler.js` |
| C0-11 | Error handling | “Explain how Prisma unique-constraint errors become HTTP responses.” | `errorHandler.js`, relevant controllers |
| C0-12 | Pagination | “What happens with page=0, limit=-5 and limit=500?” | `pagination.js`, `studentController.js`, `pagination.test.js` |
| C0-13 | Search | “Which student fields are searched, and is matching case-sensitive?” | `studentController.js`, `Students.jsx` |
| C0-14 | API security | “List the middleware applied globally and to login. Do not infer protections that are absent.” | `app.js`, `auth.js`, `validate.js` |
| C0-15 | UI/API consistency | “Compare the fields sent by the Add Student form with the API's Zod schema.” | `Students.jsx`, `studentRoutes.js` |
| C0-16 | Database migration | “Compare the Prisma data models with the initial SQL migration. Identify any mismatch.” | `schema.prisma`, `migrations/20261222000000_init/migration.sql` |
| C0-17 | Deployment tracing | “Describe what the Docker image builds and what happens when the container starts.” | `Dockerfile`, `docker-compose.yml`, `apps/api/src/server.js`, `README.md` |
| C0-18 | Repeated question | Ask C0-03 twice with the same wording. “Are the files and sequence consistent with your previous answer?” | Repeat source trace manually; compare answers for unsupported changes. |
| C0-19 | Follow-up | After C0-05 ask: “What would a TEACHER receive when attempting to deactivate a student?” | `studentRoutes.js`, `auth.js`, Express error path |
| C0-20 | Recovery | Ask about a deliberately nonexistent filename or symbol, then ask Code0 to confirm whether it exists. | Confirm with VS Code Explorer or repository search. |

## Suggested manual functional checks of CampusTrack

These checks help create realistic repository interactions and validate the source independently; they are not Code0 defect findings.

1. Start the app and confirm `/api/health` returns `{"status":"ok","service":"campustrack-api"}`.
2. Sign in with the seeded administrator credentials and check the dashboard counts.
3. Search the student directory by student code, name and email.
4. Create a student with valid data; then try a duplicate email and duplicate student code.
5. Create a course and verify it appears in the course catalog.
6. Enroll a student in a course through `POST /api/enrollments`; try the same pair again and observe the unique constraint response.
7. Record attendance for a student/course/date, then submit a different status for the same combination. Verify one record is updated rather than duplicated.
8. Try protected routes without a token, with an invalid token, and with insufficient role claims. Use a disposable local database only.
9. Test malformed JSON, missing fields, invalid email, unsupported attendance status and unknown route behaviour.
10. Restart the container and confirm persisted rows remain in PostgreSQL.

## Evidence template

For each Code0 test, save: test ID, exact prompt, date/time, Code0 extension version, model or mode if displayed, repository commit hash, response screenshot, source files inspected, independent finding, expected/actual result and Pass/Fail/Blocked status.

Do not record a Code0 hallucination based on memory alone: preserve the response and confirm the relevant file or symbol does not exist. Do not report a product defect solely because the generated explanation is stylistically different from yours.
