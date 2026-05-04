// server/validations/languageValidation.js

const validateLanguage = (name) => {
    if (!name || name.trim() === '') {
        throw new Error('Language name is required');
    }
};

module.exports = {
    validateLanguage
};