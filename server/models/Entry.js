// server/models/Entry.js
const { pool } = require("../config/db");

// 🆕 CREATE ENTRY
const createEntry = async (data) => {
  const {
    word,
    transliteration,
    meaning,
    language_id,
    resource_person_id,
    image_path,
    audio_path,
  } = data;

  const [result] = await pool.query(
    `INSERT INTO entries 
    (word, transliteration, meaning, language_id, resource_person_id, image_path, audio_path)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      word,
      transliteration || null,
      meaning,
      language_id,
      resource_person_id,
      image_path || null,
      audio_path || null,
    ],
  );

  return result;
};

// 📋 GET PENDING ENTRIES
const getByStatus = async (status) => {
  const [rows] = await pool.query(
    `SELECT * FROM entries 
     WHERE status = ? 
     ORDER BY created_at DESC`,
    [status],
  );
  return rows;
};

// 🌍 GET ALL APPROVED ENTRIES (FOR HOMEPAGE)
const getAllEntries = async () => {
  const [rows] = await pool.query(
    `SELECT * FROM entries 
     WHERE status = 'APPROVED'
     ORDER BY created_at DESC`,
  );
  return rows;
};

// 📚 GET APPROVED ENTRIES BY LANGUAGE
const getApprovedEntriesByLanguage = async (language_id) => {
  const [rows] = await pool.query(
    `SELECT * FROM entries 
     WHERE language_id = ? AND status = 'APPROVED'
     ORDER BY created_at DESC`,
    [language_id],
  );
  return rows;
};

// 📊 COUNT BY STATUS (FOR DASHBOARD)
const countByStatus = async (status) => {
  const [rows] = await pool.query(
    `SELECT COUNT(*) AS count FROM entries WHERE status = ?`,
    [status],
  );
  return rows[0].count;
};

// 🔄 UPDATE STATUS (APPROVE / REJECT)
const updateStatus = async (id, status) => {
  const [result] = await pool.query(
    `UPDATE entries 
     SET status = ?, verified_at = NOW()
     WHERE id = ?`,
    [status, id],
  );
  return result;
};

// ❌ DELETE ENTRY (OPTIONAL)
const deleteEntry = async (id) => {
  const [result] = await pool.query(`DELETE FROM entries WHERE id = ?`, [id]);
  return result;
};

// ✅ FINAL EXPORT
module.exports = {
  createEntry,
  getByStatus,
  getAllEntries,
  getApprovedEntriesByLanguage,
  countByStatus,
  updateStatus,
  deleteEntry,
};
