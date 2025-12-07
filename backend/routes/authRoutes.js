const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const AdminUser = require("../models/Adminuser");

const router = express.Router();

// Create default admin on startup
async function ensureDefaultAdmin() {
  const email = process.env.ADMIN_DEFAULT_EMAIL;
  const password = process.env.ADMIN_DEFAULT_PASSWORD;

  if (!email || !password) return;

  const existing = await AdminUser.findOne({ email });
  if (!existing) {
    const hash = await bcrypt.hash(password, 10);
    await AdminUser.create({ email, passwordHash: hash });
    console.log("Default admin created:", email);
  }
}

// POST /api/auth/login
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const admin = await AdminUser.findOne({ email });
    if (!admin) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: admin._id, email: admin.email, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token, email: admin.email, role: admin.role });
  } catch (err) {
    next(err);
  }
});

module.exports = { authRouter: router, ensureDefaultAdmin };
