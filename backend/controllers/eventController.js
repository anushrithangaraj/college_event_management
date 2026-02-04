const Event = require('../models/Event');
const Registration = require('../models/Registration');

// Create new event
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

// Get events by type
exports.getEventsByType = async (req, res) => {
  try {
    const events = await Event.find({ 
      eventType: req.params.eventType,
      registrationLastDate: { $gte: new Date() }
    }).sort({ createdAt: -1 });
    
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get event by ID
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Register for event
// Register for event (updated for users)
exports.registerForEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    
    // Check if registration is still open
    if (new Date() > event.registrationLastDate) {
      return res.status(400).json({ message: 'Registration closed' });
    }

    // Check if user is already registered for this event
    if (req.user) {
      const existingRegistration = await Registration.findOne({
        event: req.params.id,
        user: req.user.id
      });
      
      if (existingRegistration) {
        return res.status(400).json({ 
          message: 'You are already registered for this event' 
        });
      }
    }

    // Validate registration fields
    const errors = [];
    event.registrationFields.forEach(field => {
      if (field.required && !req.body[field.fieldName]) {
        errors.push(`${field.fieldName} is required`);
      }
      
      // Validate email format
      if (field.fieldType === 'email' && req.body[field.fieldName]) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(req.body[field.fieldName])) {
          errors.push(`${field.fieldName} must be a valid email`);
        }
      }
      
      // Validate dropdown options
      if (field.fieldType === 'dropdown' && field.options && req.body[field.fieldName]) {
        if (!field.options.includes(req.body[field.fieldName])) {
          errors.push(`${field.fieldName} must be one of: ${field.options.join(', ')}`);
        }
      }
    });
    
    if (errors.length > 0) {
      return res.status(400).json({ message: errors.join(', ') });
    }
    
   // In registerForEvent function, fix the user ID assignment:
// Create registration
const registrationData = {
  event: req.params.id,
  userData: req.body
};

// Add user ID if logged in
if (req.user) {
  registrationData.user = req.user.id;
  
  // Check if user is already registered for this event
  const existingRegistration = await Registration.findOne({
    event: req.params.id,
    user: req.user.id
  });
  
  if (existingRegistration) {
    return res.status(400).json({ 
      message: 'You are already registered for this event' 
    });
  }
}

const registration = new Registration(registrationData);
await registration.save();
    
    // Populate event details for response
    await registration.populate('event', 'title');
    
    // Return success response
    res.status(201).json({ 
      message: 'Registration successful',
      registrationId: registration._id,
      eventTitle: registration.event.title,
      registeredAt: registration.registeredAt
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      error: error.message || 'Internal server error' 
    });
  }
};
// Get registrations for event
exports.getEventRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ event: req.params.id })
      .populate('event', 'title');
    
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
