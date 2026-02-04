const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { 
  getAdminEvents, 
  createEvent, 
  getEventRegistrations,
  exportRegistrations 
} = require('../controllers/adminController');
const { updateEvent, deleteEvent } = require('../controllers/adminController');

// All admin routes require authentication
router.use(authMiddleware);

// @route   GET /api/admin/events
// @desc    Get all events created by admin
// @access  Private
router.get('/events', getAdminEvents);

// @route   POST /api/admin/events
// @desc    Create new event
// @access  Private
router.post('/events', createEvent);

// @route   GET /api/admin/events/:id/registrations
// @desc    Get event registrations
// @access  Private
router.get('/events/:id/registrations', getEventRegistrations);

// @route   GET /api/admin/events/:id/export
// @desc    Export registrations as CSV
// @access  Private
router.get('/events/:id/export', exportRegistrations);

// @route   PUT /api/admin/events/:id
// @desc    Update an event
// @access  Private
router.put('/events/:id', updateEvent);

// @route   DELETE /api/admin/events/:id
// @desc    Delete an event
// @access  Private
router.delete('/events/:id', deleteEvent);

module.exports = router;