const express = require('express');
const router = express.Router();
const { 
  registerUser, 
  loginUser, 
  getCurrentUser, 
  getUserRegistrations,
  updateProfile 
} = require('../controllers/userController');
const { userAuthMiddleware, requireUserAuth } = require('../middleware/userAuthMiddleware');

// Apply user auth middleware to all routes
router.use(userAuthMiddleware);

// @route   POST /api/users/register
// @desc    Register a new user
// @access  Public
router.post('/register', registerUser);

// @route   POST /api/users/login
// @desc    Login user
// @access  Public
router.post('/login', loginUser);

// @route   GET /api/users/me
// @desc    Get current user
// @access  Private
router.get('/me', requireUserAuth, getCurrentUser);

// @route   GET /api/users/my-registrations
// @desc    Get user's event registrations
// @access  Private
router.get('/my-registrations', requireUserAuth, getUserRegistrations);

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', requireUserAuth, updateProfile);

module.exports = router;