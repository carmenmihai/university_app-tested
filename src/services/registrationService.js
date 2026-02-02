import { sequelize } from "../db.js";
import {
  CourseSection,
  CourseRegistration,
  StudentSchedule,
} from "../models/index.js";

export async function registerForSection({ studentId, sectionId }) {
  return sequelize.transaction(async (t) => {
    const section = await CourseSection.findByPk(sectionId, { transaction: t });
    if (!section) throw new Error("Section not found");

    const existing = await CourseRegistration.findOne({
      where: { studentId, sectionId },
      transaction: t,
    });
    if (existing) throw new Error("Already registered");

    const now = new Date();
    let status = "waitlisted";
    if (section.enrolledCount < section.capacity) {
      status = "enrolled";
      section.enrolledCount += 1;
      await section.save({ transaction: t });
    }
    const reg = await CourseRegistration.create(
      { studentId, sectionId, registrationDate: now, status },
      { transaction: t },
    );

    if (status === "enrolled") {
      await StudentSchedule.create(
        {
          studentId,
          registrationId: reg.id,
          semester: section.semester,
          year: section.year,
        },
        { transaction: t },
      );
    }

    return reg;
  });
}

export async function dropRegistration({ studentId, registrationId }) {
  return sequelize.transaction(async (t) => {
    const reg = await CourseRegistration.findByPk(registrationId, {
      transaction: t,
    });
    if (!reg) throw new Error("Registration not found");
    if (reg.studentId !== studentId) throw new Error("Forbidden");

    const section = await CourseSection.findByPk(reg.sectionId, {
      transaction: t,
    });

    const wasEnrolled = reg.status === "enrolled";
    reg.status = "dropped";
    await reg.save({ transaction: t });

    await StudentSchedule.destroy({
      where: { registrationId },
      transaction: t,
    });

    if (wasEnrolled && section) {
      // Free a seat
      section.enrolledCount = Math.max(0, section.enrolledCount - 1);
      await section.save({ transaction: t });
      // Promote earliest waitlisted
      const nextWaitlisted = await CourseRegistration.findOne({
        where: { sectionId: section.id, status: "waitlisted" },
        order: [["registrationDate", "ASC"]],
        transaction: t,
      });
      if (nextWaitlisted) {
        nextWaitlisted.status = "enrolled";
        await nextWaitlisted.save({ transaction: t });
        section.enrolledCount += 1;
        await section.save({ transaction: t });
        await StudentSchedule.create(
          {
            studentId: nextWaitlisted.studentId,
            registrationId: nextWaitlisted.id,
            semester: section.semester,
            year: section.year,
          },
          { transaction: t },
        );
      }
    }

    return reg;
  });
}
