# University – Website QA

## Project Overview

A manual Quality Assurance project that tests an AI-generated full-stack university web application supporting student and instructor workflows.

I performed end-to-end manual testing to check application functionality, validate backend API behavior, find defects, and document the results in Jira and Xray.

> **Application under test:** [university_app](https://github.com/glitchitsystem/university_app.git) by glitchitsystem.
> The QA work in this README (test design, execution, defect reporting and investigation) is my own. The original application documentation is kept unchanged at the bottom of this file.

---

## Tools & Technologies

| Tool            | Purpose                                   |
| --------------- | ----------------------------------------- |
| Jira            | Issue tracking and defect management      |
| Xray            | Test case management and execution        |
| Google Chrome   | Browser-based testing                     |
| Chrome DevTools | Network and Console inspection            |
| GitHub          | Version control and project documentation |
| Node.js & npm   | Local application environment             |

## Testing Environment

| Item         | Value                                            |
| ------------ | ------------------------------------------------ |
| Frontend     | `http://localhost:5173/`                         |
| Backend API  | `http://localhost:3000`                          |
| Browser      | Google Chrome                                    |
| Testing Type | Manual Functional Testing and End-to-End Testing |

---

## Testing Scope

I designed and ran **48 manual test cases** across **9 functional areas**:

1. Authentication & Navigation
2. Courses
3. Sections
4. Schedule & Registrations
5. Directories & Books
6. Authentication & Session
7. Registration Actions
8. Profile Updates – Student
9. Profile Updates – Instructor

The test cases are organized in Jira Xray with one shared precondition, and each one is linked to its User Story for requirement traceability.

---

## Test Execution Results

| Metric           | Result    |
| ---------------- | --------- |
| Total Test Cases | 48        |
| ✅ Passed        | 46        |
| ❌ Failed        | 2         |
| Pass Rate        | **95.8%** |

Execution results are recorded in Xray, and the Jira workflow statuses of the related User Stories show which passed and which failed.

**Both failed test cases (registration from Sections and registration from Course Details) trace back to the same defect**, described below.

---

## Defect Report

**Jira Project:** University – Website QA

### Reported Bug

Clicking **Register** (from Sections or Course Details) returns `400 "Already registered"` despite no enrollment shown.

### Affected Workflows

- Registration from the **Sections** list
- Registration from the **Course Details** page

### Steps to Reproduce

1. Log in as a student.
2. Open the **Sections** list, or open a course's **Course Details** page.
3. Choose a section where no enrollment is shown for the student.
4. Click **Register**.

### Expected Result

Registration succeeds when the student has no active enrollment and all other registration requirements are met.

### Actual Result

Registration fails with `400 Bad Request` and the message `Already registered`, even though no active enrollment is shown.

**DevTools evidence:**

```
POST /api/registrations → 400 Bad Request
{ "message": "Already registered" }
```

### Technical Investigation

Backend code investigation identified a potential issue in duplicate-registration validation:

- The registration endpoint checks for an existing record using `studentId` and `sectionId` without considering registration status.
- Additionally, the drop operation updates the registration status to `dropped` while retaining the record.
- As a result, previously dropped registrations may still be detected as existing registrations, preventing re-registration.

The backend implementation supports this suspected root cause, pending verification against the affected database record.

---

## QA Evidence

### Xray Test Execution

Execution results for the 48 manual test cases and their pass/fail statuses.

![Xray Test Execution](docs/xray-test-execution.png)

### Xray Test Repository

The 48 test cases organized by functional area.

![Xray Test Repository](docs/xray-test-repository.png)

### Jira Bug Report

The registration defect, its reproduction steps, and the technical investigation.

## Additional Evidence

### Jira Bug Report 1

The registration defect, its reproduction steps, and the technical investigation.

![Jira Bug Report 1](docs/jira-bug-report-1.png)

### Jira Board

Jira board and workflow statuses.

![Jira Board](docs/jira-board.png)

### Jira Bug Report 2

Additional bug report evidence.

![Jira Bug Report 2](docs/jira-bug-report-2.png)

### Course Details Registration Error

Course Details registration error.

![Course Details](docs/bug-devtools-course-details.png)

### Sections Registration Error

Sections registration error.

![Sections](docs/bug-devtools-sections.png)

---

## Skills Demonstrated

- Manual functional and end-to-end testing
- Test case design, execution, and requirement traceability
- API response validation with Chrome DevTools
- Defect reporting and root-cause investigation
- Test management with Jira and Xray

---

---

# Original Application Documentation

_The original application description, features, and installation instructions are kept unchanged below._

---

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
