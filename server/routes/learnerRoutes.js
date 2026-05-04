const express = require('express');
const router = express.Router();

const learnerController = require('../controllers/learnerController');

// Public access (no auth required)
router.get('/languages', learnerController.getLanguages);
router.get('/entries/:language_id', learnerController.getEntriesByLanguage);
router.get("/entries", learnerController.getAllEntries);

module.exports = router;