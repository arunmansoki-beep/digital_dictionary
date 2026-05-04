// server/services/languageService.js

const Language = require('../models/Language');
const { validateLanguage } = require('../validations/languageValidation');

// Add language
const addLanguage = async (name) => {

    // 1. Validate input
    validateLanguage(name);

    // 2. Check duplicate
    const existing = await Language.findByName(name);
    if (existing) {
        throw new Error('Language already exists');
    }

    // 3. Save
    await Language.createLanguage(name);

    return { message: 'Language added successfully' };
};

// Get all languages
const getLanguages = async () => {
    return await Language.getAllLanguages();
};

module.exports = {
    addLanguage,
    getLanguages
};