# University API + Web (SQLite + React + Sequelize)

Feature-rich Express API for the University database in `university.db` (SQLite) and a lightweight React web app to interact with it. Supports instructor and student roles with JWT auth, CRUD endpoints, and registration workflows.

## Setup

1. Ensure `university.db` exists in the project root or set `SQLITE_PATH`.
2. Install dependencies (root):

```bash
npm install
```

3. Install web app dependencies:

```bash
# Option A
cd web && npm install

# Option B (from repo root)
npm --prefix web install
```

4. Start API + Web together (dev):

```bash
npm run dev
```

This runs:

- API on http://localhost:3000
- Web app on http://localhost:5173

5. Start API only (prod-like, with seed on boot):

```bash
npm start
```

## API Docs (Swagger)

- UI: http://localhost:3000/docs
- Spec (JSON): http://localhost:3000/docs.json
- Auth: Click "Authorize" in Swagger (scheme `BearerAuth`) and paste your JWT.
- Get a token: `POST /auth/login` with `{ "email": "jane.doe@example.edu", "role": "student" }` or `{ "email": "ada@university.edu", "role": "instructor" }`.
  - `npm start` seeds these demo users automatically.

## Web App

- URL: http://localhost:5173
- The web app consumes the API at `http://localhost:3000` by default.
- To point the web app to a different API origin, set `VITE_API_URL` when running the dev server:

```bash
# from web/
VITE_API_URL=http://localhost:3000 npm run dev
```

### Features

- Login (demo): enter email + role (`student` or `instructor`) to obtain a JWT.
- Courses list with basic filtering.
- Sections list with filtering; students can register (enroll or waitlist).
- Student schedule view with ability to drop registrations.

## Auth

- `POST /auth/login` `{ email, role }` → returns `token`
  - role: `student` or `instructor`
  - Demo auth verifies email exists in respective table.
- `GET /auth/me` (Bearer token) → returns profile

### Demo Logins

- Student: email `jane.doe@example.edu`, role `student`
- Instructor: email `ada@university.edu`, role `instructor`
- No password is required in this demo; token is issued by email + role.

## Core Endpoints

- `GET /api/students` list with search/pagination
- `GET /api/students/:id`
- `PUT /api/students/:id` (student updates own profile)

- `GET /api/instructors` list with search/pagination
- `GET /api/instructors/:id`
- `PUT /api/instructors/:id` (instructor updates own profile)

- `GET /api/courses` filters: `department`, `credits`, `search`
- `GET /api/courses/:id`
- `GET /api/courses/:id/books`
- `GET /api/courses/:id/sections`

- `GET /api/sections` filters: `courseId`, `instructorId`, `semester`, `year`
- `GET /api/sections/:id`
- `POST /api/sections` (instructor)
- `PUT /api/sections/:id` (instructor owns section)

- `GET /api/registrations` (student: own; instructor: filter by `sectionId`)
- `POST /api/registrations/register` (student) `{ sectionId }`
- `POST /api/registrations/drop` (student) `{ registrationId }`

- `GET /api/schedules` (student) filters: `semester`, `year`

## Registration Logic

- Register: if capacity available → `enrolled` and increment `enrolledCount`; else `waitlisted`.
- Drop: mark `dropped`, remove schedule, decrement `enrolledCount`, promote earliest waitlisted if any.

## Scripts

- `npm run dev`: Run API and Web concurrently for local development.
- `npm run api`: Run the API server only (no seed).
- `npm start`: Seed demo data then start API only.
- `npm run build:web`: Build the web app for production.
- `npm run preview:web`: Preview the built web app locally.
