const validateEntry = (data) => {

    if (!data.word || data.word.length < 2) {
        throw new Error("Word must be at least 2 characters");
    }

    if (!data.transliteration) {
        throw new Error("Transliteration is required");
    }

    if (!data.meaning) {
        throw new Error("Meaning is required");
    }

    if (!data.language_id || isNaN(data.language_id)) {
        throw new Error("Valid language is required");
    }

    if (!data.name) {
        throw new Error("Resource person name is required");
    }

};

module.exports = { validateEntry };