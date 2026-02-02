import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "University API",
      version: "1.0.0",
      description:
        "API documentation for the University Class Registration System",
    },
    servers: [{ url: "/" }],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        ErrorResponse: {
          type: "object",
          properties: { error: { type: "string" } },
        },
        HealthResponse: {
          type: "object",
          properties: { ok: { type: "boolean" }, error: { type: "string" } },
        },
        LoginRequest: {
          type: "object",
          required: ["email", "role"],
          properties: {
            email: { type: "string", format: "email" },
            role: { type: "string", enum: ["student", "instructor"] },
          },
        },
        LoginResponse: {
          type: "object",
          properties: {
            token: { type: "string" },
            role: { type: "string" },
            user: { type: "object" },
          },
        },
        MeResponse: {
          type: "object",
          properties: {
            role: { type: "string" },
            user: { type: "object" },
          },
        },
        // Domain schemas
        Instructor: {
          type: "object",
          properties: {
            id: { type: "integer" },
            firstName: { type: "string" },
            lastName: { type: "string" },
            email: { type: "string" },
            phone: { type: "string" },
            department: { type: "string" },
            officeLocation: { type: "string" },
            hireDate: { type: "string", format: "date-time" },
          },
        },
        Student: {
          type: "object",
          properties: {
            id: { type: "integer" },
            firstName: { type: "string" },
            lastName: { type: "string" },
            email: { type: "string" },
            studentId: { type: "string" },
            phone: { type: "string" },
            dateOfBirth: { type: "string", format: "date-time" },
            address: { type: "string" },
            major: { type: "string" },
            enrollmentDate: { type: "string", format: "date-time" },
          },
        },
        Course: {
          type: "object",
          properties: {
            id: { type: "integer" },
            courseCode: { type: "string" },
            name: { type: "string" },
            description: { type: "string" },
            credits: { type: "integer" },
            department: { type: "string" },
            prerequisites: { type: "string" },
          },
        },
        CourseSection: {
          type: "object",
          properties: {
            id: { type: "integer" },
            courseId: { type: "integer" },
            instructorId: { type: "integer" },
            sectionNumber: { type: "string" },
            semester: { type: "string" },
            year: { type: "integer" },
            capacity: { type: "integer" },
            enrolledCount: { type: "integer" },
            meetingDays: { type: "string" },
            startTime: { type: "string" },
            endTime: { type: "string" },
            location: { type: "string" },
          },
        },
        CourseSectionDetail: {
          allOf: [
            { $ref: "#/components/schemas/CourseSection" },
            {
              type: "object",
              properties: {
                Course: { $ref: "#/components/schemas/Course" },
                Instructor: { $ref: "#/components/schemas/Instructor" },
              },
            },
          ],
        },
        CourseRegistration: {
          type: "object",
          properties: {
            id: { type: "integer" },
            studentId: { type: "integer" },
            sectionId: { type: "integer" },
            registrationDate: { type: "string", format: "date-time" },
            status: {
              type: "string",
              enum: ["enrolled", "waitlisted", "dropped"],
            },
            grade: { type: "string" },
          },
        },
        CourseRegistrationDetail: {
          allOf: [
            { $ref: "#/components/schemas/CourseRegistration" },
            {
              type: "object",
              properties: {
                CourseSection: { $ref: "#/components/schemas/CourseSection" },
                Student: { $ref: "#/components/schemas/Student" },
              },
            },
          ],
        },
        Book: {
          type: "object",
          properties: {
            id: { type: "integer" },
            isbn: { type: "string" },
            title: { type: "string" },
            author: { type: "string" },
            publisher: { type: "string" },
            edition: { type: "string" },
            price: { type: "number" },
            publicationYear: { type: "integer" },
          },
        },
        CourseBookMapping: {
          type: "object",
          properties: {
            id: { type: "integer" },
            courseId: { type: "integer" },
            bookId: { type: "integer" },
            Book: { $ref: "#/components/schemas/Book" },
          },
        },
        StudentSchedule: {
          type: "object",
          properties: {
            id: { type: "integer" },
            studentId: { type: "integer" },
            registrationId: { type: "integer" },
            semester: { type: "string" },
            year: { type: "integer" },
          },
        },
        StudentScheduleItem: {
          allOf: [
            { $ref: "#/components/schemas/StudentSchedule" },
            {
              type: "object",
              properties: {
                CourseRegistration: {
                  allOf: [
                    { $ref: "#/components/schemas/CourseRegistration" },
                    {
                      type: "object",
                      properties: {
                        CourseSection: {
                          $ref: "#/components/schemas/CourseSection",
                        },
                      },
                    },
                  ],
                },
              },
            },
          ],
        },
        // Common list wrappers
        PaginatedStudents: {
          type: "object",
          properties: {
            data: {
              type: "array",
              items: { $ref: "#/components/schemas/Student" },
            },
            total: { type: "integer" },
            page: { type: "integer" },
            pageSize: { type: "integer" },
          },
        },
        PaginatedInstructors: {
          type: "object",
          properties: {
            data: {
              type: "array",
              items: { $ref: "#/components/schemas/Instructor" },
            },
            total: { type: "integer" },
            page: { type: "integer" },
            pageSize: { type: "integer" },
          },
        },
        PaginatedCourses: {
          type: "object",
          properties: {
            data: {
              type: "array",
              items: { $ref: "#/components/schemas/Course" },
            },
            total: { type: "integer" },
            page: { type: "integer" },
            pageSize: { type: "integer" },
          },
        },
        PaginatedSections: {
          type: "object",
          properties: {
            data: {
              type: "array",
              items: { $ref: "#/components/schemas/CourseSection" },
            },
            total: { type: "integer" },
            page: { type: "integer" },
            pageSize: { type: "integer" },
          },
        },
        PaginatedRegistrations: {
          type: "object",
          properties: {
            data: {
              type: "array",
              items: { $ref: "#/components/schemas/CourseRegistrationDetail" },
            },
            total: { type: "integer" },
            page: { type: "integer" },
            pageSize: { type: "integer" },
          },
        },
        PaginatedSchedules: {
          type: "object",
          properties: {
            data: {
              type: "array",
              items: { $ref: "#/components/schemas/StudentScheduleItem" },
            },
            total: { type: "integer" },
            page: { type: "integer" },
            pageSize: { type: "integer" },
          },
        },
        PaginatedBooks: {
          type: "object",
          properties: {
            data: {
              type: "array",
              items: { $ref: "#/components/schemas/Book" },
            },
            total: { type: "integer" },
            page: { type: "integer" },
            pageSize: { type: "integer" },
          },
        },
      },
    },
    security: [{ BearerAuth: [] }],
    tags: [
      { name: "Auth", description: "Authentication endpoints" },
      { name: "System", description: "System endpoints" },
      { name: "Students", description: "Student resources" },
      { name: "Instructors", description: "Instructor resources" },
      { name: "Courses", description: "Course resources" },
      { name: "Sections", description: "Course section resources" },
      { name: "Registrations", description: "Course registrations" },
      { name: "Schedules", description: "Student schedules" },
      { name: "Books", description: "Book resources" },
    ],
    paths: {
      "/health": {
        get: {
          tags: ["System"],
          summary: "Health check",
          responses: {
            200: {
              description: "Service is healthy",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/HealthResponse" },
                  example: { ok: true },
                },
              },
            },
            500: {
              description: "Service error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/HealthResponse" },
                  example: { ok: false, error: "Database connection failed" },
                },
              },
            },
          },
        },
      },
      "/auth/login": {
        post: {
          tags: ["Auth"],
          summary: "Login (demo: email + role)",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/LoginRequest" },
                example: { email: "jane.doe@example.edu", role: "student" },
              },
            },
          },
          responses: {
            200: {
              description: "Logged in",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/LoginResponse" },
                  example: {
                    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                    role: "student",
                    user: { id: 101, email: "jane.doe@example.edu" },
                  },
                },
              },
            },
            400: {
              description: "Bad request",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                  example: { error: "email and role required" },
                },
              },
            },
            404: {
              description: "User not found",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                  example: { error: "User not found" },
                },
              },
            },
            500: {
              description: "Server error",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                  example: { error: "Login failed" },
                },
              },
            },
          },
        },
      },
      "/auth/me": {
        get: {
          tags: ["Auth"],
          summary: "Current user profile",
          security: [{ BearerAuth: [] }],
          responses: {
            200: {
              description: "User info",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/MeResponse" },
                  example: {
                    role: "student",
                    user: {
                      id: 101,
                      firstName: "Jane",
                      lastName: "Doe",
                      email: "jane.doe@example.edu",
                      studentId: "S1234567",
                    },
                  },
                },
              },
            },
            401: {
              description: "Unauthorized",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                  example: { error: "Missing token" },
                },
              },
            },
            404: {
              description: "User not found",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                  example: { error: "User not found" },
                },
              },
            },
          },
        },
      },
      // Students
      "/api/students": {
        get: {
          tags: ["Students"],
          summary: "List students",
          security: [{ BearerAuth: [] }],
          parameters: [
            { in: "query", name: "page", schema: { type: "integer" } },
            { in: "query", name: "pageSize", schema: { type: "integer" } },
            { in: "query", name: "search", schema: { type: "string" } },
          ],
          responses: {
            200: {
              description: "Paginated students",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/PaginatedStudents" },
                  example: {
                    data: [
                      {
                        id: 101,
                        firstName: "Jane",
                        lastName: "Doe",
                        email: "jane.doe@example.edu",
                        studentId: "S1234567",
                      },
                    ],
                    total: 1,
                    page: 1,
                    pageSize: 20,
                  },
                },
              },
            },
            401: {
              description: "Unauthorized",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                  example: { error: "Missing token" },
                },
              },
            },
          },
        },
      },
      "/api/students/{id}": {
        get: {
          tags: ["Students"],
          summary: "Get student by ID",
          security: [{ BearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: {
            200: {
              description: "Student",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Student" },
                  example: {
                    id: 101,
                    firstName: "Jane",
                    lastName: "Doe",
                    email: "jane.doe@example.edu",
                    studentId: "S1234567",
                  },
                },
              },
            },
            401: {
              description: "Unauthorized",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                  example: { error: "Invalid token" },
                },
              },
            },
            404: { description: "Not found" },
          },
        },
        put: {
          tags: ["Students"],
          summary: "Update own student profile",
          security: [{ BearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Student" },
                example: {
                  firstName: "Jane",
                  lastName: "Doe",
                  phone: "+1-555-0100",
                  address: "123 Campus Rd",
                  major: "Computer Science",
                },
              },
            },
          },
          responses: {
            200: {
              description: "Updated",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Student" },
                  example: {
                    id: 101,
                    firstName: "Jane",
                    lastName: "Doe",
                    phone: "+1-555-0100",
                    address: "123 Campus Rd",
                    major: "Computer Science",
                  },
                },
              },
            },
            403: { description: "Can only update own profile" },
            404: { description: "Not found" },
            401: {
              description: "Unauthorized",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                  example: { error: "Missing token" },
                },
              },
            },
          },
        },
      },
      // Instructors
      "/api/instructors": {
        get: {
          tags: ["Instructors"],
          summary: "List instructors",
          security: [{ BearerAuth: [] }],
          parameters: [
            { in: "query", name: "page", schema: { type: "integer" } },
            { in: "query", name: "pageSize", schema: { type: "integer" } },
            { in: "query", name: "search", schema: { type: "string" } },
          ],
          responses: {
            200: {
              description: "Paginated instructors",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/PaginatedInstructors" },
                },
              },
            },
          },
        },
      },
      "/api/instructors/{id}": {
        get: {
          tags: ["Instructors"],
          summary: "Get instructor by ID",
          security: [{ BearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          responses: {
            200: {
              description: "Instructor",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Instructor" },
                },
              },
            },
            404: { description: "Not found" },
            401: {
              description: "Unauthorized",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                  example: { error: "Missing token" },
                },
              },
            },
          },
        },
        put: {
          tags: ["Instructors"],
          summary: "Update own instructor profile",
          security: [{ BearerAuth: [] }],
          parameters: [
            {
              in: "path",
              name: "id",
              required: true,
              schema: { type: "integer" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                401: {
                  description: "Unauthorized",
                  content: {
                    "application/json": {
                      schema: { $ref: "#/components/schemas/ErrorResponse" },
                      example: { error: "Invalid token" },
                    },
                  },
                },
                schema: { $ref: "#/components/schemas/Instructor" },
              },
            },
          },
          responses: {
            200: {
              description: "Updated",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Instructor" },
                },
              },
            },
            403: { description: "Can only update own profile" },
            404: { description: "Not found" },
            requestBody: {
              required: true,
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/Instructor" },
                  example: {
                    phone: "+1-555-0123",
                    officeLocation: "Bldg A, Room 12",
                  },
                },
              },
            },
          },
        },
        // Courses
        401: {
          description: "Unauthorized",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
              example: { error: "Missing token" },
            },
          },
        },
        "/api/courses": {
          get: {
            tags: ["Courses"],
            summary: "List courses",
            security: [{ BearerAuth: [] }],
            parameters: [
              { in: "query", name: "page", schema: { type: "integer" } },
              { in: "query", name: "pageSize", schema: { type: "integer" } },
              { in: "query", name: "department", schema: { type: "string" } },
              { in: "query", name: "credits", schema: { type: "integer" } },
              { in: "query", name: "search", schema: { type: "string" } },
            ],
            responses: {
              200: {
                description: "Paginated courses",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/PaginatedCourses" },
                  },
                },
              },
            },
            example: {
              data: [
                {
                  id: 10,
                  courseCode: "CS101",
                  name: "Intro to CS",
                  credits: 3,
                  department: "CS",
                },
              ],
              total: 1,
              page: 1,
              pageSize: 20,
            },
          },
        },
        "/api/courses/{id}": {
          401: {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
                example: { error: "Missing token" },
              },
            },
          },
          get: {
            tags: ["Courses"],
            summary: "Get course by ID",
            security: [{ BearerAuth: [] }],
            parameters: [
              {
                in: "path",
                name: "id",
                required: true,
                schema: { type: "integer" },
              },
            ],
            responses: {
              200: {
                description: "Course",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/Course" },
                  },
                },
              },
              404: { description: "Not found" },
              example: {
                id: 10,
                courseCode: "CS101",
                name: "Intro to CS",
                description: "Basics of computing",
                credits: 3,
                department: "CS",
              },
            },
          },
        },
        401: {
          description: "Unauthorized",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
              example: { error: "Invalid token" },
            },
          },
        },
        "/api/courses/{id}/books": {
          get: {
            tags: ["Courses"],
            summary: "List course book mappings",
            security: [{ BearerAuth: [] }],
            parameters: [
              {
                in: "path",
                name: "id",
                required: true,
                schema: { type: "integer" },
              },
            ],
            responses: {
              200: {
                description: "Mappings",
                content: {
                  "application/json": {
                    schema: {
                      type: "array",
                      items: { $ref: "#/components/schemas/CourseBookMapping" },
                    },
                  },
                },
              },
            },
            example: [
              {
                id: 1,
                courseId: 10,
                bookId: 200,
                Book: {
                  id: 200,
                  isbn: "978-1-4028-9462-6",
                  title: "CS Fundamentals",
                  author: "A. Author",
                },
              },
            ],
          },
        },
        "/api/courses/{id}/sections": {
          401: {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
                example: { error: "Missing token" },
              },
            },
          },
          get: {
            tags: ["Courses"],
            summary: "List sections for course",
            security: [{ BearerAuth: [] }],
            parameters: [
              {
                in: "path",
                name: "id",
                required: true,
                schema: { type: "integer" },
              },
            ],
            responses: {
              200: {
                description: "Sections",
                content: {
                  "application/json": {
                    schema: {
                      type: "array",
                      items: { $ref: "#/components/schemas/CourseSection" },
                    },
                  },
                },
              },
            },
            example: [
              {
                id: 501,
                courseId: 10,
                instructorId: 1,
                sectionNumber: "A",
                semester: "Fall",
                year: 2026,
                capacity: 30,
                enrolledCount: 28,
              },
            ],
          },
        },
        // Sections
        401: {
          description: "Unauthorized",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
              example: { error: "Invalid token" },
            },
          },
        },
        "/api/sections": {
          get: {
            tags: ["Sections"],
            summary: "List sections",
            security: [{ BearerAuth: [] }],
            parameters: [
              { in: "query", name: "page", schema: { type: "integer" } },
              { in: "query", name: "pageSize", schema: { type: "integer" } },
              { in: "query", name: "courseId", schema: { type: "integer" } },
              {
                in: "query",
                name: "instructorId",
                schema: { type: "integer" },
              },
              { in: "query", name: "semester", schema: { type: "string" } },
              { in: "query", name: "year", schema: { type: "integer" } },
            ],
            responses: {
              200: {
                description: "Paginated sections",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/PaginatedSections" },
                  },
                },
              },
            },
            example: {
              data: [
                {
                  id: 501,
                  courseId: 10,
                  instructorId: 1,
                  sectionNumber: "A",
                  semester: "Fall",
                  year: 2026,
                  capacity: 30,
                  enrolledCount: 28,
                },
              ],
              total: 1,
              page: 1,
              pageSize: 20,
            },
          },
          post: {
            tags: ["Sections"],
            401: {
              description: "Unauthorized",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                  example: { error: "Missing token" },
                },
              },
            },
            summary: "Create section (instructor)",
            security: [{ BearerAuth: [] }],
            requestBody: {
              required: true,
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/CourseSection" },
                },
              },
            },
            responses: {
              example: {
                courseId: 10,
                instructorId: 1,
                sectionNumber: "B",
                semester: "Spring",
                year: 2026,
                capacity: 25,
                meetingDays: "MWF",
                startTime: "09:00",
                endTime: "09:50",
                location: "Room 101",
              },
              201: {
                description: "Created",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/CourseSection" },
                  },
                },
              },
              500: { description: "Failed to create" },
              example: {
                id: 502,
                courseId: 10,
                instructorId: 1,
                sectionNumber: "B",
                semester: "Spring",
                year: 2026,
                capacity: 25,
                enrolledCount: 0,
                meetingDays: "MWF",
                startTime: "09:00",
                endTime: "09:50",
                location: "Room 101",
              },
            },
          },
        },
        "/api/sections/{id}": {
          401: {
            description: "Unauthorized",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
                example: { error: "Missing token" },
              },
            },
          },
          get: {
            tags: ["Sections"],
            summary: "Get section by ID (with course & instructor)",
            security: [{ BearerAuth: [] }],
            parameters: [
              {
                in: "path",
                name: "id",
                required: true,
                schema: { type: "integer" },
              },
            ],
            responses: {
              200: {
                description: "Section detail",
                content: {
                  "application/json": {
                    schema: {
                      $ref: "#/components/schemas/CourseSectionDetail",
                    },
                  },
                },
              },
              404: { description: "Not found" },
              example: {
                id: 501,
                courseId: 10,
                instructorId: 1,
                sectionNumber: "A",
                semester: "Fall",
                year: 2026,
                capacity: 30,
                enrolledCount: 28,
                Course: {
                  id: 10,
                  courseCode: "CS101",
                  name: "Intro to CS",
                },
                Instructor: {
                  id: 1,
                  firstName: "Ada",
                  lastName: "Lovelace",
                  email: "ada@university.edu",
                },
              },
            },
          },
          put: {
            401: {
              description: "Unauthorized",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" },
                  example: { error: "Invalid token" },
                },
              },
            },
            tags: ["Sections"],
            summary: "Update section (instructor)",
            security: [{ BearerAuth: [] }],
            parameters: [
              {
                in: "path",
                name: "id",
                required: true,
                schema: { type: "integer" },
              },
            ],
            requestBody: {
              required: true,
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/CourseSection" },
                },
              },
            },
            responses: {
              example: {
                capacity: 32,
                meetingDays: "TuTh",
                startTime: "10:00",
                endTime: "11:15",
              },
              200: {
                description: "Updated",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/CourseSection" },
                  },
                },
              },
              403: { description: "Can only update your sections" },
              example: {
                id: 501,
                courseId: 10,
                instructorId: 1,
                sectionNumber: "A",
                semester: "Fall",
                year: 2026,
                capacity: 32,
                enrolledCount: 28,
                meetingDays: "TuTh",
                startTime: "10:00",
                endTime: "11:15",
              },
              404: { description: "Not found" },
            },
          },
        },
        401: {
          description: "Unauthorized",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
              example: { error: "Missing token" },
            },
          },
        },
        // Registrations
        "/api/registrations": {
          get: {
            tags: ["Registrations"],
            summary: "List registrations (current user)",
            security: [{ BearerAuth: [] }],
            parameters: [
              { in: "query", name: "page", schema: { type: "integer" } },
              { in: "query", name: "pageSize", schema: { type: "integer" } },
              {
                in: "query",
                name: "sectionId",
                schema: { type: "integer" },
                description: "Instructor filter",
              },
            ],
            responses: {
              200: {
                description: "Paginated registrations",
                content: {
                  "application/json": {
                    schema: {
                      $ref: "#/components/schemas/PaginatedRegistrations",
                    },
                  },
                },
              },
            },
          },
        },
        "/api/registrations/register": {
          post: {
            tags: ["Registrations"],
            summary: "Register for section (student)",
            security: [{ BearerAuth: [] }],
            requestBody: {
              required: true,
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    required: ["sectionId"],
                    properties: { sectionId: { type: "integer" } },
                  },
                  example: { sectionId: 501 },
                },
              },
            },
            responses: {
              201: {
                description: "Created registration",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/CourseRegistration" },
                    example: {
                      id: 9002,
                      studentId: 101,
                      sectionId: 501,
                      registrationDate: "2026-01-24T08:00:00Z",
                      status: "enrolled",
                      grade: null,
                    },
                  },
                },
              },
              400: {
                description:
                  "Already registered / section not found / capacity full",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/ErrorResponse" },
                    example: { error: "Already registered" },
                  },
                },
              },
              401: {
                description: "Unauthorized",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/ErrorResponse" },
                    example: { error: "Missing token" },
                  },
                },
              },
            },
          },
        },
        "/api/registrations/drop": {
          post: {
            tags: ["Registrations"],
            summary: "Drop registration (student)",
            security: [{ BearerAuth: [] }],
            requestBody: {
              required: true,
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    required: ["registrationId"],
                    properties: { registrationId: { type: "integer" } },
                  },
                  example: { registrationId: 9002 },
                },
              },
            },
            responses: {
              200: {
                description: "Dropped",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/CourseRegistration" },
                    example: {
                      id: 9002,
                      studentId: 101,
                      sectionId: 501,
                      registrationDate: "2026-01-24T08:00:00Z",
                      status: "dropped",
                      grade: null,
                    },
                  },
                },
              },
              400: {
                description: "Forbidden / not found",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/ErrorResponse" },
                    example: { error: "Forbidden" },
                  },
                },
              },
              401: {
                description: "Unauthorized",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/ErrorResponse" },
                    example: { error: "Missing token" },
                  },
                },
              },
            },
          },
        },
        // Schedules
        "/api/schedules": {
          get: {
            tags: ["Schedules"],
            summary: "List current student's schedule",
            security: [{ BearerAuth: [] }],
            parameters: [
              { in: "query", name: "page", schema: { type: "integer" } },
              { in: "query", name: "pageSize", schema: { type: "integer" } },
              { in: "query", name: "semester", schema: { type: "string" } },
              { in: "query", name: "year", schema: { type: "integer" } },
            ],
            responses: {
              200: {
                description: "Paginated schedule",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/PaginatedSchedules" },
                    example: {
                      data: [
                        {
                          id: 3001,
                          studentId: 101,
                          registrationId: 9001,
                          semester: "Fall",
                          year: 2026,
                          CourseRegistration: {
                            id: 9001,
                            sectionId: 501,
                            status: "enrolled",
                            CourseSection: {
                              id: 501,
                              courseId: 10,
                              sectionNumber: "A",
                            },
                          },
                        },
                      ],
                      total: 1,
                      page: 1,
                      pageSize: 20,
                    },
                  },
                },
              },
              401: {
                description: "Unauthorized",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/ErrorResponse" },
                    example: { error: "Missing token" },
                  },
                },
              },
            },
          },
        },
        // Books
        "/api/books": {
          get: {
            tags: ["Books"],
            summary: "List books",
            security: [{ BearerAuth: [] }],
            parameters: [
              { in: "query", name: "page", schema: { type: "integer" } },
              { in: "query", name: "pageSize", schema: { type: "integer" } },
              { in: "query", name: "search", schema: { type: "string" } },
            ],
            responses: {
              200: {
                description: "Paginated books",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/PaginatedBooks" },
                    example: {
                      data: [
                        {
                          id: 200,
                          isbn: "978-1-4028-9462-6",
                          title: "CS Fundamentals",
                          author: "A. Author",
                          publicationYear: 2021,
                        },
                      ],
                      total: 1,
                      page: 1,
                      pageSize: 20,
                    },
                  },
                },
              },
              401: {
                description: "Unauthorized",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/ErrorResponse" },
                    example: { error: "Missing token" },
                  },
                },
              },
            },
          },
        },
        "/api/books/{id}": {
          get: {
            tags: ["Books"],
            summary: "Get book by ID",
            security: [{ BearerAuth: [] }],
            parameters: [
              {
                in: "path",
                name: "id",
                required: true,
                schema: { type: "integer" },
              },
            ],
            responses: {
              200: {
                description: "Book",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/Book" },
                    example: {
                      id: 200,
                      isbn: "978-1-4028-9462-6",
                      title: "CS Fundamentals",
                      author: "A. Author",
                      publisher: "Uni Press",
                      edition: "2nd",
                      price: 59.99,
                      publicationYear: 2021,
                    },
                  },
                },
              },
              401: {
                description: "Unauthorized",
                content: {
                  "application/json": {
                    schema: { $ref: "#/components/schemas/ErrorResponse" },
                    example: { error: "Invalid token" },
                  },
                },
              },
              404: { description: "Not found" },
            },
          },
        },
      },
    },
  },
  apis: [],
};

// Generate Swagger specification and export as default
const swaggerSpec = swaggerJsdoc(options);
export default swaggerSpec;
