const express = require('express');
const router = express.Router();
const { 
  getEventsByType, 
  getEventById, 
  registerForEvent 
} = require('../controllers/eventController');
const { userAuthMiddleware } = require('../middleware/userAuthMiddleware');

// Apply user auth middleware to all routes
router.use(userAuthMiddleware);

// @route   GET /api/events/type/:eventType
// @desc    Get events by type
// @access  Public
router.get('/type/:eventType', getEventsByType);

// @route   GET /api/events/:id
// @desc    Get event by ID
// @access  Public
router.get('/:id', getEventById);

// @route   POST /api/events/:id/register
// @desc    Register for event
// @access  Public/Private (optional auth)
router.post('/:id/register', registerForEvent);

module.exports = router;