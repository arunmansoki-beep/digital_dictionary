// server/models/ResourcePerson.js

const { pool } = require("../config/db");

// 🆕 CREATE RESOURCE PERSON
const create = async (data) => {
  const { name, tribe, village, contact, consent } = data;

  const [result] = await pool.query(
    `INSERT INTO resource_persons 
     (name, tribe, village, contact, consent)
     VALUES (?, ?, ?, ?, ?)`,
    [name, tribe, village, contact, consent],
  );

  return result;
};

module.exports = {
  create,
};
