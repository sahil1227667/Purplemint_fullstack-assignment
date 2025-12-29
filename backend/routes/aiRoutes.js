const express = require('express');
const router = express.Router();
const { analyzeText } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

// This connects the URL to the Controller
router.post('/analyze', protect, analyzeText);

module.exports = router;