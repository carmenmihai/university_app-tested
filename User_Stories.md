# User Stories (Web App)

This document lists atomic user stories for the React web application only. Stories focus on user-visible behavior and avoid database or API implementation details.

## View Stories

### Authentication & Navigation

- As a signed-in user, I see my role and email in the header so that I can confirm which account is active.
- As a signed-in user, I see which section is active in the navbar so that I know where I am.
- As a signed-in user, I can navigate to Courses so that I can explore the catalog.
- As a signed-in user, I can navigate to Sections so that I can view section offerings.
- As a signed-in user, I can navigate to Books so that I can see course materials.
- As a signed-in user, I can navigate to Students so that I can view student directory info shown by the portal.
- As a signed-in user, I can navigate to Instructors so that I can view instructor directory info shown by the portal.
- As a signed-in user, I can navigate to Registrations so that I can review registration records relevant to me.
- As a signed-in student, I can navigate to My Schedule so that I can view my upcoming classes.
- As a signed-in user, I can navigate to Profile so that I can view and edit my personal information.

### Courses

- As a user, I can view a list of courses so that I can discover classes.
- As a user, I can filter courses by a free-text search so that I can find relevant titles.
- As a user, I can filter courses by department so that I can narrow results.
- As a user, I can open a course to see its details so that I can learn more about it.
- As a user, I can view books associated with a course so that I know required materials.
- As a user, I can view sections for a course so that I can see when it is offered.

### Sections

- As a user, I can view a list of sections so that I can browse offerings.
- As a user, I can filter sections by course ID so that I can see offerings for a specific course.
- As a user, I can filter sections by instructor ID so that I can see sections taught by a specific instructor.
- As a user, I can filter sections by semester so that I can target a term.
- As a user, I can filter sections by year so that I can target an academic year.

### Schedule & Registrations

- As a student, I can view my scheduled classes so that I can confirm my enrollment.
- As a student, I can view my registrations so that I can review enrollment history and status.
- As an instructor, I can view registrations so that I can see enrollment for my classes.
- As an instructor, I can filter registrations by section ID so that I can focus on one section.

### Directories & Books

- As a user, I can view a list of books so that I can discover course materials.
- As a user, I can filter books by a free-text search so that I can find specific titles, authors, or ISBNs.
- As a user, I can view a list of students so that I can see directory information provided by the portal.
- As a user, I can filter students by a free-text search so that I can find a student by name, email, or ID.
- As a user, I can view a list of instructors so that I can see directory information provided by the portal.
- As a user, I can filter instructors by a free-text search so that I can find an instructor by name, email, or department.

## Update Stories

### Authentication & Session

- As a user, I can choose my role (student or instructor) on the sign-in form so that the app tailors my experience.
- As a user, I can enter my email and sign in so that I can access protected features.
- As a user, I see an error message if sign-in fails so that I know what went wrong.
- As a signed-in user, I can log out so that I can end my session.

### Registration Actions

- As a student, I can register for a section from the sections list so that I can quickly add a class.
- As a student, I can start registration for a section from the course details so that I can enroll from context.
- As a student, I can drop a registration from my schedule so that I can adjust my course load.

### Profile Updates — Student

- As a student, I can update my first name so that my profile reflects my preferred information.
- As a student, I can update my last name so that my profile reflects my preferred information.
- As a student, I can update my phone so that my contact information is current.
- As a student, I can update my address so that my personal information is current.
- As a student, I can update my major so that my academic information is current.

### Profile Updates — Instructor

- As an instructor, I can update my first name so that my profile reflects my preferred information.
- As an instructor, I can update my last name so that my profile reflects my preferred information.
- As an instructor, I can update my phone so that my contact information is current.
- As an instructor, I can update my department so that my assignment information is current.
- As an instructor, I can update my office location so that my contact information is current.
