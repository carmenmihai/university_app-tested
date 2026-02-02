import express from "express";
import { Book, CourseBook } from "../models/index.js";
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
    if (req.query.search) {
      const q = req.query.search;
      where[Op.or] = [
        { title: { [Op.like]: `%${q}%` } },
        { author: { [Op.like]: `%${q}%` } },
        { isbn: { [Op.like]: `%${q}%` } },
      ];
    }
    const result = await Book.findAndCountAll({ limit, offset, where });
    res.json({ data: result.rows, total: result.count, page, pageSize });
  } catch (err) {
    res.status(500).json({ error: "Failed to list books" });
  }
});

router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const item = await Book.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch book" });
  }
});

export default router;
