const mongoose = require('mongoose');

const fieldSchema = new mongoose.Schema({
  fieldName: {
    type: String,
    required: true
  },
  fieldType: {
    type: String,
    enum: ['text', 'number', 'email', 'dropdown'],
    required: true
  },
  options: [String], // For dropdown fields
  required: {
    type: Boolean,
    default: false
  }
});

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  eventType: {
    type: String,
    enum: ['Intra-college', 'Inter-college'],
    required: true
  },
  venue: {
    building: String,
    room: String,
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  registrationLastDate: {
    type: Date,
    required: true
  },
  registrationFields: [fieldSchema],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Event', eventSchema);