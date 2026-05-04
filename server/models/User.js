// server/models/User.js
const { pool } = require("../config/db");

// Find user by username
const findByUsername = async (username) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE username = ?", [
    username,
  ]);
  return rows[0];
};

const createUser = async ({ username, password, role }) => {
  const query = `
        INSERT INTO users (username, password, role)
        VALUES (?, ?, ?)
    `;

  await pool.execute(query, [username, password, role]);
};

module.exports = {
  findByUsername,
  createUser,
};
