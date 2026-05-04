// server/routes/adminRoutes.js

const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");

// ✅ FIXED IMPORT
const { requireAuth, requireRole } = require("../middleware/authMiddleware");

const ROLES = require("../utils/constants/roles");
const upload = require("../middleware/upload");

// 🌐 ADD LANGUAGE (ADMIN ONLY)
router.post(
  "/languages",
  requireAuth,
  requireRole(ROLES.ADMIN),
  adminController.addLanguage,
);

// 🆕 CREATE ENTRY (ADMIN ONLY)
router.post(
  "/entries",
  requireAuth,
  requireRole(ROLES.ADMIN),

  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "audio", maxCount: 1 },
  ]),

  adminController.createEntry,
);

// 📊 DASHBOARD
router.get(
  "/dashboard",
  requireAuth,
  requireRole(ROLES.ADMIN),
  adminController.getDashboard,
);

module.exports = router;
