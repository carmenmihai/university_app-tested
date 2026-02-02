import express from "express";
import { CourseSection, Course, Instructor } from "../models/index.js";
import { authMiddleware, roleGuard } from "../middleware/auth.js";
import { Op } from "sequelize";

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

router.get("/", authMiddleware, async (req, res) => {
  try {
    const { limit, offset, page, pageSize } = getPagination(req);
    const where = {};
    if (req.query.courseId) where.courseId = parseInt(req.query.courseId);
    if (req.query.instructorId)
      where.instructorId = parseInt(req.query.instructorId);
    if (req.query.semester) where.semester = req.query.semester;
    if (req.query.year) where.year = parseInt(req.query.year);
    const result = await CourseSection.findAndCountAll({
      limit,
      offset,
      where,
    });
    res.json({ data: result.rows, total: result.count, page, pageSize });
  } catch (err) {
    res.status(500).json({ error: "Failed to list sections" });
  }
});

router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const item = await CourseSection.findByPk(req.params.id, {
      include: [Course, Instructor],
    });
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch section" });
  }
});

// Instructor can create section
router.post(
  "/",
  authMiddleware,
  roleGuard(["instructor"]),
  async (req, res) => {
    try {
      const payload = { ...req.body };
      const item = await CourseSection.create(payload);
      res.status(201).json(item);
    } catch (err) {
      res.status(500).json({ error: "Failed to create section" });
    }
  },
);

// Instructor can update own sections
router.put(
  "/:id",
  authMiddleware,
  roleGuard(["instructor"]),
  async (req, res) => {
    try {
      const item = await CourseSection.findByPk(req.params.id);
      if (!item) return res.status(404).json({ error: "Not found" });
      if (item.instructorId !== req.user.id) {
        return res.status(403).json({ error: "Can only update your sections" });
      }
      await item.update(req.body);
      res.json(item);
    } catch (err) {
      res.status(500).json({ error: "Failed to update section" });
    }
  },
);

export default router;
