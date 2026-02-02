import express from "express";
import { CourseRegistration, CourseSection, Student } from "../models/index.js";
import { authMiddleware, roleGuard } from "../middleware/auth.js";
import {
  registerForSection,
  dropRegistration,
} from "../services/registrationService.js";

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

// List registrations for current user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const { limit, offset, page, pageSize } = getPagination(req);
    let where = {};
    if (req.user.role === "student") {
      where.studentId = req.user.id;
    } else if (req.user.role === "instructor") {
      // for instructors, filter by their sections if sectionId provided
      if (req.query.sectionId) where.sectionId = parseInt(req.query.sectionId);
    }
    const result = await CourseRegistration.findAndCountAll({
      limit,
      offset,
      where,
      include: [CourseSection, Student],
    });
    res.json({ data: result.rows, total: result.count, page, pageSize });
  } catch (err) {
    res.status(500).json({ error: "Failed to list registrations" });
  }
});

// Student registers for a section
router.post(
  "/register",
  authMiddleware,
  roleGuard(["student"]),
  async (req, res) => {
    try {
      const { sectionId } = req.body || {};
      if (!sectionId)
        return res.status(400).json({ error: "sectionId required" });
      const reg = await registerForSection({
        studentId: req.user.id,
        sectionId: parseInt(sectionId),
      });
      res.status(201).json(reg);
    } catch (err) {
      res.status(400).json({ error: err.message || "Failed to register" });
    }
  },
);

// Student drops a registration
router.post(
  "/drop",
  authMiddleware,
  roleGuard(["student"]),
  async (req, res) => {
    try {
      const { registrationId } = req.body || {};
      if (!registrationId)
        return res.status(400).json({ error: "registrationId required" });
      const reg = await dropRegistration({
        studentId: req.user.id,
        registrationId: parseInt(registrationId),
      });
      res.json(reg);
    } catch (err) {
      res.status(400).json({ error: err.message || "Failed to drop" });
    }
  },
);

export default router;
