# Database Schema Documentation

## Overview

The University Database is organized into 8 main tables with the following relationships:

## Entity Relationship Diagram

```
┌──────────────────┐         ┌──────────────────┐
│   INSTRUCTORS    │         │    STUDENTS      │
├──────────────────┤         ├──────────────────┤
│ id (PK)          │         │ id (PK)          │
│ firstName        │         │ firstName        │
│ lastName         │         │ lastName         │
│ email (UNIQUE)   │         │ email (UNIQUE)   │
│ phone            │         │ studentId (UK)   │
│ department       │         │ phone            │
│ officeLocation   │         │ dateOfBirth      │
│ hireDate         │         │ address          │
└────────┬─────────┘         │ major            │
         │                    │ enrollmentDate   │
         │                    └────────┬─────────┘
         │                            │
         │1      N                    │
         ├─────────────────────────────┤
         │                            │
         │                       1    │N
    ┌────▼────────────────────────┴─────┐
    │    COURSE_SECTIONS               │
    ├──────────────────────────────────┤
    │ id (PK)                          │
    │ courseId (FK) ──────────────┐    │
    │ instructorId (FK) ─────┐    │    │
    │ sectionNumber          │    │    │
    │ semester               │    │    │
    │ year                   │    │    │
    │ capacity               │    │    │
    │ enrolledCount          │    │    │
    │ meetingDays            │    │    │
    │ startTime              │    │    │
    │ endTime                │    │    │
    │ location               │    │    │
    └────┬──────────────────────┬────┬─┘
         │         N       1    │    │
         │                      │    │
    ┌────▼──────────────────────┼────┼──────────────┐
    │  COURSE_REGISTRATIONS     │    │              │
    ├───────────────────────────┼────┼──────────────┤
    │ id (PK)                   │    │              │
    │ studentId (FK) ◄──────────┼────┘              │
    │ sectionId (FK) ◄──────────┘                   │
    │ registrationDate          │                   │
    │ status                    │                   │
    │ grade                     │                   │
    └────┬──────────────────────┼──────────────────┘
         │                      │
    1    │N                1    │N
    ┌────▼────────────────────┴──────────────┐
    │   STUDENT_SCHEDULES                    │
    ├────────────────────────────────────────┤
    │ id (PK)                                │
    │ studentId (FK)                         │
    │ registrationId (FK)                    │
    │ semester                               │
    │ year                                   │
    └────────────────────────────────────────┘

┌──────────────────┐
│     COURSES      │
├──────────────────┤
│ id (PK)          │
│ courseCode (UK)  │
│ name             │
│ description      │
│ credits          │
│ department       │
│ prerequisites    │
└────────┬─────────┘
         │
         │1    N
         └─────────────────────────┐
                                   │
                   ┌───────────────┤
                   │ N         1   │
            ┌──────▼──────────────┴─────┐
            │    COURSE_BOOKS           │
            ├───────────────────────────┤
            │ id (PK)                   │
            │ courseId (FK)             │
            │ bookId (FK)               │
            │ isRequired                │
            └───────────────┬───────────┘
                            │
                            │ N  1
                            └──────────────────┐
                                              │
                                   ┌──────────▼──────┐
                                   │     BOOKS       │
                                   ├─────────────────┤
                                   │ id (PK)         │
                                   │ isbn (UNIQUE)   │
                                   │ title           │
                                   │ author          │
                                   │ publisher       │
                                   │ edition         │
                                   │ price           │
                                   │ publicationYear │
                                   └─────────────────┘
```

## Detailed Table Specifications

### INSTRUCTORS
Stores faculty and teaching staff information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique instructor identifier |
| firstName | STRING | NOT NULL | Instructor's first name |
| lastName | STRING | NOT NULL | Instructor's last name |
| email | STRING | NOT NULL, UNIQUE | University email address |
| phone | STRING | | Phone number |
| department | STRING | NOT NULL | Department assignment |
| officeLocation | STRING | | Office building and room |
| hireDate | DATE | | Date hired |

**Relationships:**
- One-to-Many: INSTRUCTORS → COURSE_SECTIONS

### STUDENTS
Stores student information and enrollment data.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique student identifier |
| firstName | STRING | NOT NULL | Student's first name |
| lastName | STRING | NOT NULL | Student's last name |
| email | STRING | NOT NULL, UNIQUE | University email address |
| studentId | STRING | NOT NULL, UNIQUE | Student ID number |
| phone | STRING | | Phone number |
| dateOfBirth | DATE | | Date of birth |
| address | STRING | | Mailing address |
| major | STRING | | Major field of study |
| enrollmentDate | DATE | NOT NULL | Date enrolled at university |

**Relationships:**
- One-to-Many: STUDENTS → COURSE_REGISTRATIONS
- One-to-Many: STUDENTS → STUDENT_SCHEDULES

### COURSES
Stores course catalog information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique course identifier |
| courseCode | STRING | NOT NULL, UNIQUE | Course code (e.g., CS1050) |
| name | STRING | NOT NULL | Course title |
| description | TEXT | | Course description |
| credits | INTEGER | NOT NULL | Credit hours (1-4) |
| department | STRING | NOT NULL | Offering department |
| prerequisites | TEXT | | Required prerequisites |

**Relationships:**
- One-to-Many: COURSES → COURSE_SECTIONS
- One-to-Many: COURSES → COURSE_BOOKS

### COURSE_SECTIONS
Stores individual course section instances with scheduling.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique section identifier |
| courseId | INTEGER | NOT NULL, FOREIGN KEY | Reference to COURSES.id |
| instructorId | INTEGER | NOT NULL, FOREIGN KEY | Reference to INSTRUCTORS.id |
| sectionNumber | STRING | NOT NULL | Section letter (A, B, C, etc.) |
| semester | STRING | NOT NULL | Fall, Spring, or Summer |
| year | INTEGER | NOT NULL | Academic year |
| capacity | INTEGER | NOT NULL | Maximum student enrollment |
| enrolledCount | INTEGER | DEFAULT 0 | Current enrollment |
| meetingDays | STRING | | Days course meets (MWF, TTh, etc.) |
| startTime | TIME | | Class start time |
| endTime | TIME | | Class end time |
| location | STRING | | Classroom location |

**Relationships:**
- Many-to-One: COURSE_SECTIONS → INSTRUCTORS
- Many-to-One: COURSE_SECTIONS → COURSES
- One-to-Many: COURSE_SECTIONS → COURSE_REGISTRATIONS

### COURSE_REGISTRATIONS
Stores student enrollments in course sections.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique registration ID |
| studentId | INTEGER | NOT NULL, FOREIGN KEY | Reference to STUDENTS.id |
| sectionId | INTEGER | NOT NULL, FOREIGN KEY | Reference to COURSE_SECTIONS.id |
| registrationDate | DATE | NOT NULL | Date of registration |
| status | ENUM | DEFAULT 'enrolled' | enrolled, waitlisted, dropped |
| grade | STRING | | Final grade (A, B+, C, etc.) |

**Relationships:**
- Many-to-One: COURSE_REGISTRATIONS → STUDENTS
- Many-to-One: COURSE_REGISTRATIONS → COURSE_SECTIONS
- One-to-One: COURSE_REGISTRATIONS → STUDENT_SCHEDULES

### BOOKS
Stores textbook catalog information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique book identifier |
| isbn | STRING | NOT NULL, UNIQUE | International Standard Book Number |
| title | STRING | NOT NULL | Book title |
| author | STRING | NOT NULL | Author name |
| publisher | STRING | | Publishing company |
| edition | STRING | | Edition information |
| price | DECIMAL(10,2) | | Retail price |
| publicationYear | INTEGER | | Year published |

**Relationships:**
- One-to-Many: BOOKS → COURSE_BOOKS

### COURSE_BOOKS
Junction table for many-to-many relationship between courses and books.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique relationship ID |
| courseId | INTEGER | NOT NULL, FOREIGN KEY | Reference to COURSES.id |
| bookId | INTEGER | NOT NULL, FOREIGN KEY | Reference to BOOKS.id |
| isRequired | BOOLEAN | DEFAULT true | Whether book is required |

**Relationships:**
- Many-to-One: COURSE_BOOKS → COURSES
- Many-to-One: COURSE_BOOKS → BOOKS

### STUDENT_SCHEDULES
Stores student's course schedule for each semester.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique schedule ID |
| studentId | INTEGER | NOT NULL, FOREIGN KEY | Reference to STUDENTS.id |
| registrationId | INTEGER | NOT NULL, FOREIGN KEY | Reference to COURSE_REGISTRATIONS.id |
| semester | STRING | NOT NULL | Fall, Spring, or Summer |
| year | INTEGER | NOT NULL | Academic year |

**Relationships:**
- Many-to-One: STUDENT_SCHEDULES → STUDENTS
- Many-to-One: STUDENT_SCHEDULES → COURSE_REGISTRATIONS

## Key Relationships

### One-to-Many Relationships
- **INSTRUCTORS → COURSE_SECTIONS**: Each instructor can teach multiple sections
- **COURSES → COURSE_SECTIONS**: Each course can have multiple sections
- **STUDENTS → COURSE_REGISTRATIONS**: Each student can register for multiple courses
- **COURSE_SECTIONS → COURSE_REGISTRATIONS**: Each section can have multiple student registrations
- **STUDENTS → STUDENT_SCHEDULES**: Each student has a schedule for each semester
- **COURSES → COURSE_BOOKS**: Each course can have multiple textbooks
- **BOOKS → COURSE_BOOKS**: Each book can be used in multiple courses

### Many-to-Many Relationships
- **COURSES ↔ BOOKS** (through COURSE_BOOKS): Courses require multiple books, books are used in multiple courses

## Indexes

For optimal performance, consider adding indexes on:
- INSTRUCTORS(email)
- STUDENTS(email, studentId)
- COURSES(courseCode)
- COURSE_SECTIONS(courseId, instructorId, semester, year)
- COURSE_REGISTRATIONS(studentId, sectionId, status)
- BOOKS(isbn)
- COURSE_BOOKS(courseId, bookId)
- STUDENT_SCHEDULES(studentId, semester, year)

## Constraints

### Unique Constraints
- INSTRUCTORS.email
- STUDENTS.email
- STUDENTS.studentId
- COURSES.courseCode
- BOOKS.isbn

### Foreign Key Constraints
All foreign keys enforce referential integrity with cascade behavior for consistency.

### Enumeration Constraints
- COURSE_REGISTRATIONS.status: 'enrolled', 'waitlisted', 'dropped'
- Semester: 'Fall', 'Spring', 'Summer'

## Sample Data Distribution

| Table | Sample Records | Notes |
|-------|---|---|
| INSTRUCTORS | 120 | 10-12 per department across 10 departments |
| STUDENTS | 150 | Distributed across majors |
| COURSES | 120 | 12 courses per department across 10 departments |
| COURSE_SECTIONS | 1,440 | ~12 sections per course |
| COURSE_REGISTRATIONS | 450+ | 3-4 courses per student on average |
| BOOKS | 120 | Realistic ISBN and pricing |
| COURSE_BOOKS | 450+ | 1-4 books per course |
| STUDENT_SCHEDULES | 450+ | One entry per registration |
