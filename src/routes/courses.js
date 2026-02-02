import express from "express";
import { Course, CourseBook, Book, CourseSection } from "../models/index.js";
import { authMiddleware } from "../middleware/auth.js";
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
    if (req.query.department) where.department = req.query.department;
    if (req.query.credits) where.credits = parseInt(req.query.credits);
    if (req.query.search) {
      const q = req.query.search;
      where[Op.or] = [
        { name: { [Op.like]: `%${q}%` } },
        { courseCode: { [Op.like]: `%${q}%` } },
        { description: { [Op.like]: `%${q}%` } },
      ];
    }
    const result = await Course.findAndCountAll({ limit, offset, where });
    res.json({ data: result.rows, total: result.count, page, pageSize });
  } catch (err) {
    res.status(500).json({ error: "Failed to list courses" });
  }
});

router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const item = await Course.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch course" });
  }
});

router.get("/:id/books", authMiddleware, async (req, res) => {
  try {
    const courseId = parseInt(req.params.id);
    const mappings = await CourseBook.findAll({
      where: { courseId },
      include: [Book],
    });
    res.json(mappings);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch course books" });
  }
});

router.get("/:id/sections", authMiddleware, async (req, res) => {
  try {
    const courseId = parseInt(req.params.id);
    const sections = await CourseSection.findAll({ where: { courseId } });
    res.json(sections);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch sections" });
  }
});

export default router;
