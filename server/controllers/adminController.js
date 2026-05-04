const languageService = require("../services/languageService");
const entryService = require("../services/entryService");
const adminService = require("../services/adminService");
const ResourcePerson = require("../models/ResourcePerson");
const { successResponse, errorResponse } = require("../utils/responseHandler");

// 🌐 ADD LANGUAGE
const addLanguage = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return errorResponse(res, "Language name is required");
    }

    const result = await languageService.addLanguage(name);

    return successResponse(res, null, result.message);
  } catch (error) {
    return errorResponse(res, error.message);
  }
};

// 🆕 CREATE ENTRY
const createEntry = async (req, res, next) => {
  try {
    const files = req.files || {};

    // ✅ FIXED PATHS
    const image_path = files.image
      ? `/uploads/images/${files.image[0].filename}`
      : null;

    const audio_path = files.audio
      ? `/uploads/audios/${files.audio[0].filename}`
      : null;

    const {
      word,
      transliteration,
      meaning,
      language_id,
      name,
      tribe,
      village,
      contact,
      consent,
    } = req.body;

    if (!word || !meaning || !language_id || !name) {
      return res.status(400).json({
        success: false,
        message:
          "word, meaning, language_id, and resource person name are required",
      });
    }

    const cleanConsent =
      consent === "true" || consent === "1" || consent === "on" ? 1 : 0;

    // ✅ CREATE RESOURCE PERSON
    const rpResult = await ResourcePerson.create({
      name,
      tribe: tribe || null,
      village: village || null,
      contact: contact || null,
      consent: cleanConsent,
    });

    const resource_person_id = rpResult.insertId;

    // ✅ CREATE ENTRY
    await entryService.createEntry({
      word,
      transliteration: transliteration || null,
      meaning,
      language_id,
      resource_person_id,
      image_path,
      audio_path,
    });

    return res.json({
      success: true,
      message: "Entry created successfully",
    });
  } catch (error) {
    console.log("❌ ERROR:", error.message);
    return next(error);
  }
};

// 📊 DASHBOARD
const getDashboard = async (req, res, next) => {
  try {
    const data = await adminService.getDashboardStats();

    return res.json({
      success: true,
      message: "Dashboard data",
      data,
    });
  } catch (err) {
    return next(err);
  }
};

module.exports = {
  addLanguage,
  createEntry,
  getDashboard,
};