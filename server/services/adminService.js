const { pool } = require("../config/db");

const getDashboardStats = async () => {
  const [[{ totalLanguages }]] = await pool.query(
    "SELECT COUNT(*) as totalLanguages FROM languages",
  );
  const [[{ totalEntries }]] = await pool.query(
    "SELECT COUNT(*) as totalEntries FROM entries",
  );
  const [[{ totalVerifiers }]] = await pool.query(
    "SELECT COUNT(*) as totalVerifiers FROM users WHERE role='VERIFIER'",
  );

  const [entriesPerLanguage] = await pool.query(`
        SELECT l.name, COUNT(e.id) as count
        FROM languages l
        LEFT JOIN entries e ON l.id = e.language_id
        GROUP BY l.id
    `);

  return {
    totalLanguages,
    totalEntries,
    totalVerifiers,
    entriesPerLanguage,
  };
};

module.exports = { getDashboardStats };
