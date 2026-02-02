import express from "express";
import { Instructor, Student } from "../models/index.js";
import { signToken, authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Demo login using email + role (no password stored in DB)
router.post("/login", async (req, res) => {
  const { email, role } = req.body || {};
  if (!email || !role)
    return res.status(400).json({ error: "email and role required" });
  try {
    let user;
    if (role === "instructor") {
      user = await Instructor.findOne({ where: { email } });
    } else if (role === "student") {
      user = await Student.findOne({ where: { email } });
    } else {
      return res.status(400).json({ error: "Invalid role" });
    }
    if (!user) return res.status(404).json({ error: "User not found" });
    const token = signToken({ role, id: user.id, email });
    return res.json({ token, role, user });
  } catch (err) {
    return res.status(500).json({ error: "Login failed" });
  }
});

router.get("/me", authMiddleware, async (req, res) => {
  try {
    const { role, id } = req.user;
    let user;
    if (role === "instructor") {
      user = await Instructor.findByPk(id);
    } else if (role === "student") {
      user = await Student.findByPk(id);
    }
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ role, user });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

export default router;
