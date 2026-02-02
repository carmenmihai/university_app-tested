import dotenv from "dotenv";
import { initModels, Instructor, Student } from "./models/index.js";

dotenv.config();

async function main() {
  try {
    // Ensure tables exist
    await initModels({ sync: true });

    const [instructor, instructorCreated] = await Instructor.findOrCreate({
      where: { email: "ada@university.edu" },
      defaults: {
        firstName: "Ada",
        lastName: "Lovelace",
        email: "ada@university.edu",
        department: "CS",
        phone: "+1-555-0123",
        officeLocation: "Bldg A, Room 12",
        hireDate: new Date("2020-09-01T00:00:00Z"),
      },
    });

    const [student, studentCreated] = await Student.findOrCreate({
      where: { email: "jane.doe@example.edu" },
      defaults: {
        firstName: "Jane",
        lastName: "Doe",
        email: "jane.doe@example.edu",
        studentId: "S1234567",
        phone: "+1-555-0100",
        dateOfBirth: new Date("2003-05-10T00:00:00Z"),
        address: "123 Campus Rd",
        major: "Computer Science",
        enrollmentDate: new Date("2022-08-20T00:00:00Z"),
      },
    });

    console.log(
      `Instructor: ${instructor.email} (${instructorCreated ? "created" : "existing"})`,
    );
    console.log(
      `Student: ${student.email} (${studentCreated ? "created" : "existing"})`,
    );

    console.log("Seed complete.");
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  }
}

main();
