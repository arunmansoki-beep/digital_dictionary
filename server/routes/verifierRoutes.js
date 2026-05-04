// server/routes/verifierRoutes.js

const express = require("express");
const router = express.Router();

// ✅ FIXED IMPORT (NEW SYSTEM)
const { requireAuth, requireRole } = require("../middleware/authMiddleware");

const ROLES = require("../utils/constants/roles");
const verifierController = require("../controllers/verifierController");

// 🔐 PROTECT ALL VERIFIER ROUTES
router.use(requireAuth);
router.use(requireRole(ROLES.VERIFIER));

// 📊 SUMMARY
router.get("/summary", verifierController.getSummary);

// 📋 PENDING ENTRIES
router.get("/pending", verifierController.getPendingEntries);

// ✅ APPROVE ENTRY
router.put("/approve/:id", verifierController.approveEntry);

// ❌ REJECT ENTRY
router.put("/reject/:id", verifierController.rejectEntry);

module.exports = router;
