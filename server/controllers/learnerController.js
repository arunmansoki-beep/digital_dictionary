// server/controllers/learnerController.js

const languageService = require("../services/languageService");
const entryService = require("../services/entryService");
const { successResponse, errorResponse } = require("../utils/responseHandler");

// Get languages
const getLanguages = async (req, res) => {
  try {
    const languages = await languageService.getLanguages();

    res.json({
      success: true,
      data: languages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const Entry = require("../models/Entry");

// Get entries by language
const getEntriesByLanguage = async (req, res) => {
  try {
    const { language_id } = req.params;

    const entries = await Entry.getApprovedEntriesByLanguage(language_id);

    res.json({
      success: true,
      data: entries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// 🔥 NEW FUNCTION
const getAllEntries = async (req, res) => {
  try {
    const entries = await entryService.getAllEntries();

    res.json({
      success: true,
      data: entries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
module.exports = {
  getLanguages,
  getEntriesByLanguage,
  getAllEntries,
};
