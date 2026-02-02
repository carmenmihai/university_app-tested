import express from "express";
import { Student } from "../models/index.js";
import { Op } from "sequelize";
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

router.get("/", authMiddleware, async (req, res) => {
  try {
    const { limit, offset, page, pageSize } = getPagination(req);
    const where = {};
    if (req.query.search) {
      const q = req.query.search;
      where[Op.or] = [
        { firstName: { [Op.like]: `%${q}%` } },
        { lastName: { [Op.like]: `%${q}%` } },
        { email: { [Op.like]: `%${q}%` } },
        { studentId: { [Op.like]: `%${q}%` } },
      ];
    }
    const result = await Student.findAndCountAll({ limit, offset, where });
    res.json({ data: result.rows, total: result.count, page, pageSize });
  } catch (err) {
    res.status(500).json({ error: "Failed to list students" });
  }
});

router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const item = await Student.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch student" });
  }
});

// Student can update own profile
router.put("/:id", authMiddleware, roleGuard(["student"]), async (req, res) => {
  try {
    if (parseInt(req.params.id) !== req.user.id) {
      return res.status(403).json({ error: "Can only update own profile" });
    }
    const item = await Student.findByPk(req.params.id);
    if (!item) return res.status(404).json({ error: "Not found" });
    await item.update(req.body);
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: "Failed to update student" });
  }
});

export default router;
