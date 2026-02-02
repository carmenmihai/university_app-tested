import express from "express";
import {
  StudentSchedule,
  CourseRegistration,
  CourseSection,
} from "../models/index.js";
import { authMiddleware, roleGuard } from "../middleware/auth.js";

const router = express.Router();

function getPagination(req) {
  const page = Math.max(parseInt(req.query.page || "1"), 1);
  const pageSize = Math.min(
    Math.max(parseInt(req.query.pageSize || "20"), 1),
    100,
  );
  const offset = (page - 1) * pageSize;
  return { limit: pageSize, offset, page, pageSize };
}

router.get("/", authMiddleware, roleGuard(["student"]), async (req, res) => {
  try {
    const { limit, offset, page, pageSize } = getPagination(req);
    const where = { studentId: req.user.id };
    if (req.query.semester) where.semester = req.query.semester;
    if (req.query.year) where.year = parseInt(req.query.year);
    const result = await StudentSchedule.findAndCountAll({
      limit,
      offset,
      where,
      include: [{ model: CourseRegistration, include: [CourseSection] }],
    });
    res.json({ data: result.rows, total: result.count, page, pageSize });
  } catch (err) {
    res.status(500).json({ error: "Failed to list schedule" });
  }
});

export default router;
