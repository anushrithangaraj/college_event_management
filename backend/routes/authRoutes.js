const express = require('express');
const router = express.Router();
const { loginAdmin, getCurrentAdmin } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   POST /api/auth/login
// @desc    Authenticate admin & get token
// @access  Public
router.post('/login', loginAdmin);

// @route   GET /api/auth/me
// @desc    Get current admin
// @access  Private
router.get('/me', authMiddleware, getCurrentAdmin);

module.exports = router;