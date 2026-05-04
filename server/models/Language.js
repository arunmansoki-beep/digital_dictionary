// server/models/Language.js

const { pool } = require('../config/db');

// Create new language
const createLanguage = async (name) => {
    const [result] = await pool.query(
        'INSERT INTO languages (name) VALUES (?)',
        [name]
    );
    return result;
};

// Find language by name (for duplicate check)
const findByName = async (name) => {
    const [rows] = await pool.query(
        'SELECT * FROM languages WHERE name = ?',
        [name]
    );
    return rows[0];
};

// Get all languages
const getAllLanguages = async () => {
    const [rows] = await pool.query(
        'SELECT * FROM languages ORDER BY name ASC'
    );
    return rows;
};

module.exports = {
    createLanguage,
    findByName,
    getAllLanguages
};