const Event = require('../models/Event');
const Registration = require('../models/Registration');

// @desc    Get all events created by admin
// @route   GET /api/admin/events
// @access  Private
exports.getAdminEvents = async (req, res) => {
  try {
    const events = await Event.find({ createdBy: req.admin.id })
      .sort({ createdAt: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Create event
// @route   POST /api/admin/events
// @access  Private
exports.createEvent = async (req, res) => {
  try {
    const event = new Event({
      ...req.body,
      createdBy: req.admin.id
    });
    
    await event.save();
    res.status(201).json({ message: 'Event created successfully', event });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Get event registrations
// @route   GET /api/admin/events/:id/registrations
// @access  Private
exports.getEventRegistrations = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if admin owns the event
    if (event.createdBy.toString() !== req.admin.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const registrations = await Registration.find({ event: req.params.id })
      .sort({ registeredAt: -1 });
    
    res.json({
      event,
      registrations,
      count: registrations.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Export registrations as CSV
// @route   GET /api/admin/events/:id/export
// @access  Private
exports.exportRegistrations = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if admin owns the event
    if (event.createdBy.toString() !== req.admin.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const registrations = await Registration.find({ event: req.params.id });
    
    // Helper function to get field value
    const getFieldValue = (registration, fieldName) => {
      if (!registration.userData) return '';
      
      if (Array.isArray(registration.userData)) {
        const field = registration.userData.find(item => item.fieldName === fieldName);
        return field ? field.value : '';
      }
      
      return registration.userData[fieldName] || '';
    };
    
    // Convert to CSV
    let csv = 'Registration ID,Registration Date,';
    event.registrationFields.forEach(field => {
      csv += `${field.fieldName},`;
    });
    csv = csv.slice(0, -1) + '\n';

    registrations.forEach(reg => {
      csv += `${reg._id},${reg.registeredAt.toLocaleString()},`;
      event.registrationFields.forEach(field => {
        csv += `"${getFieldValue(reg, field.fieldName) || ''}",`;
      });
      csv = csv.slice(0, -1) + '\n';
    });

    res.header('Content-Type', 'text/csv');
    res.attachment(`registrations-${event.title}-${Date.now()}.csv`);
    res.send(csv);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Update an event
// @route   PUT /api/admin/events/:id
// @access  Private
exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    if (event.createdBy.toString() !== req.admin.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Merge updated fields
    Object.assign(event, req.body);
    await event.save();

    res.json({ message: 'Event updated successfully', event });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// @desc    Delete an event and its registrations
// @route   DELETE /api/admin/events/:id
// @access  Private
exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    // Diagnostic logging to help debug 500 errors seen from the frontend
    console.log('deleteEvent called - req.admin:', req.admin);
    console.log('deleteEvent called - event.createdBy:', event.createdBy && event.createdBy.toString());

    const adminId = req.admin && req.admin.id;
    if (!adminId || event.createdBy.toString() !== adminId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Registration.deleteMany({ event: req.params.id });
    // Use model-level deleteOne to avoid relying on document instance methods
    await Event.deleteOne({ _id: req.params.id });

    res.json({ message: 'Event and registrations deleted' });
  } catch (error) {
    console.error('deleteEvent error:', error);
    res.status(500).json({ error: error.message });
  }
};