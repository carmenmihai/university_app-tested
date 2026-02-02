import { DataTypes } from "sequelize";
import { sequelize } from "../db.js";

export const Instructor = sequelize.define(
  "INSTRUCTORS",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    firstName: { type: DataTypes.STRING, allowNull: false },
    lastName: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    phone: { type: DataTypes.STRING },
    department: { type: DataTypes.STRING, allowNull: false },
    officeLocation: { type: DataTypes.STRING },
    hireDate: { type: DataTypes.DATE },
  },
  { tableName: "INSTRUCTORS", timestamps: false },
);

export const Student = sequelize.define(
  "STUDENTS",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    firstName: { type: DataTypes.STRING, allowNull: false },
    lastName: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    studentId: { type: DataTypes.STRING, allowNull: false, unique: true },
    phone: { type: DataTypes.STRING },
    dateOfBirth: { type: DataTypes.DATE },
    address: { type: DataTypes.STRING },
    major: { type: DataTypes.STRING },
    enrollmentDate: { type: DataTypes.DATE, allowNull: false },
  },
  { tableName: "STUDENTS", timestamps: false },
);

export const Course = sequelize.define(
  "COURSES",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    courseCode: { type: DataTypes.STRING, allowNull: false, unique: true },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    credits: { type: DataTypes.INTEGER, allowNull: false },
    department: { type: DataTypes.STRING, allowNull: false },
    prerequisites: { type: DataTypes.TEXT },
  },
  { tableName: "COURSES", timestamps: false },
);

export const CourseSection = sequelize.define(
  "COURSE_SECTIONS",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    courseId: { type: DataTypes.INTEGER, allowNull: false },
    instructorId: { type: DataTypes.INTEGER, allowNull: false },
    sectionNumber: { type: DataTypes.STRING, allowNull: false },
    semester: { type: DataTypes.STRING, allowNull: false },
    year: { type: DataTypes.INTEGER, allowNull: false },
    capacity: { type: DataTypes.INTEGER, allowNull: false },
    enrolledCount: { type: DataTypes.INTEGER, defaultValue: 0 },
    meetingDays: { type: DataTypes.STRING },
    startTime: { type: DataTypes.TIME },
    endTime: { type: DataTypes.TIME },
    location: { type: DataTypes.STRING },
  },
  { tableName: "COURSE_SECTIONS", timestamps: false },
);

export const CourseRegistration = sequelize.define(
  "COURSE_REGISTRATIONS",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    studentId: { type: DataTypes.INTEGER, allowNull: false },
    sectionId: { type: DataTypes.INTEGER, allowNull: false },
    registrationDate: { type: DataTypes.DATE, allowNull: false },
    status: {
      type: DataTypes.ENUM("enrolled", "waitlisted", "dropped"),
      defaultValue: "enrolled",
    },
    grade: { type: DataTypes.STRING },
  },
  { tableName: "COURSE_REGISTRATIONS", timestamps: false },
);

export const Book = sequelize.define(
  "BOOKS",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    isbn: { type: DataTypes.STRING, allowNull: false, unique: true },
    title: { type: DataTypes.STRING, allowNull: false },
    author: { type: DataTypes.STRING, allowNull: false },
    publisher: { type: DataTypes.STRING },
    edition: { type: DataTypes.STRING },
    price: { type: DataTypes.DECIMAL(10, 2) },
    publicationYear: { type: DataTypes.INTEGER },
  },
  { tableName: "BOOKS", timestamps: false },
);

export const CourseBook = sequelize.define(
  "COURSE_BOOKS",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    courseId: { type: DataTypes.INTEGER, allowNull: false },
    bookId: { type: DataTypes.INTEGER, allowNull: false },
    isRequired: { type: DataTypes.BOOLEAN, defaultValue: true },
  },
  { tableName: "COURSE_BOOKS", timestamps: false },
);

export const StudentSchedule = sequelize.define(
  "STUDENT_SCHEDULES",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    studentId: { type: DataTypes.INTEGER, allowNull: false },
    registrationId: { type: DataTypes.INTEGER, allowNull: false },
    semester: { type: DataTypes.STRING, allowNull: false },
    year: { type: DataTypes.INTEGER, allowNull: false },
  },
  { tableName: "STUDENT_SCHEDULES", timestamps: false },
);

// Associations
Instructor.hasMany(CourseSection, { foreignKey: "instructorId" });
CourseSection.belongsTo(Instructor, { foreignKey: "instructorId" });

Course.hasMany(CourseSection, { foreignKey: "courseId" });
CourseSection.belongsTo(Course, { foreignKey: "courseId" });

Student.hasMany(CourseRegistration, { foreignKey: "studentId" });
CourseRegistration.belongsTo(Student, { foreignKey: "studentId" });

CourseSection.hasMany(CourseRegistration, { foreignKey: "sectionId" });
CourseRegistration.belongsTo(CourseSection, { foreignKey: "sectionId" });

Course.hasMany(CourseBook, { foreignKey: "courseId" });
CourseBook.belongsTo(Course, { foreignKey: "courseId" });

Book.hasMany(CourseBook, { foreignKey: "bookId" });
CourseBook.belongsTo(Book, { foreignKey: "bookId" });

Student.hasMany(StudentSchedule, { foreignKey: "studentId" });
StudentSchedule.belongsTo(Student, { foreignKey: "studentId" });

CourseRegistration.hasOne(StudentSchedule, { foreignKey: "registrationId" });
StudentSchedule.belongsTo(CourseRegistration, { foreignKey: "registrationId" });

export async function initModels({ sync = false } = {}) {
  if (sync) {
    await sequelize.sync();
  }
}
