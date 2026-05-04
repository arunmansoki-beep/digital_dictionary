// server/routes/authRoutes.js

const express = require("express");
const router = express.Router();

// ✅ FIXED IMPORT
const { requireAuth, requireRole } = require("../middleware/authMiddleware");

const authController = require("../controllers/authController");
const ROLES = require("../utils/constants/roles");

// 🔐 LOGIN
router.post("/login", authController.login);

// 🔓 LOGOUT
router.get("/logout", authController.logout);

// 👤 REGISTER (ONLY ADMIN)
router.post(
  "/register",
  requireAuth,
  requireRole(ROLES.ADMIN), // ✅ FIXED
  authController.register
);

module.exports = router;