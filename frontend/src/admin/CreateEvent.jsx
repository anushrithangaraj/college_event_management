import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEvent } from '../services/api';

const CreateEvent = () => {
  const navigate = useNavigate();
  const [eventData, setEventData] = useState({
    title: '',
    description: '',
    eventType: 'Intra-college',
    venue: {
      building: '',
      room: '',
      coordinates: { lat: 11.0330, lng: 77.0161 } // Default KEC coordinates
    },
    registrationLastDate: '',
    registrationFields: []
  });

  const [fieldType, setFieldType] = useState('text');
  const [fieldName, setFieldName] = useState('');
  const [fieldOptions, setFieldOptions] = useState('');
  const [isRequired, setIsRequired] = useState(false);
  const [venueLat, setVenueLat] = useState('11.0330');
  const [venueLng, setVenueLng] = useState('77.0161');
  const [loading, setLoading] = useState(false);

  const handleAddField = () => {
    if (!fieldName.trim()) {
      alert('Please enter a field name');
      return;
    }

    const newField = {
      fieldName: fieldName.trim(),
      fieldType,
      required: isRequired
    };

    if (fieldType === 'dropdown') {
      const options = fieldOptions.split(',').map(opt => opt.trim()).filter(opt => opt);
      if (options.length === 0) {
        alert('Please enter at least one option for dropdown');
        return;
      }
      newField.options = options;
    }

    setEventData({
      ...eventData,
      registrationFields: [...eventData.registrationFields, newField]
    });

    // Reset field form
    setFieldName('');
    setFieldOptions('');
    setIsRequired(false);
  };

  const removeField = (index) => {
    const updatedFields = [...eventData.registrationFields];
    updatedFields.splice(index, 1);
    setEventData({
      ...eventData,
      registrationFields: updatedFields
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!eventData.title.trim()) {
      alert('Please enter event title');
      return;
    }
    
    if (!eventData.description.trim()) {
      alert('Please enter event description');
      return;
    }
    
    if (!eventData.venue.building.trim()) {
      alert('Please enter venue building');
      return;
    }
    
    if (!eventData.venue.room.trim()) {
      alert('Please enter room/area');
      return;
    }
    
    if (!eventData.registrationLastDate) {
      alert('Please select registration last date');
      return;
    }

    // Update coordinates
    const updatedEventData = {
      ...eventData,
      venue: {
        ...eventData.venue,
        coordinates: {
          lat: parseFloat(venueLat) || 11.0330,
          lng: parseFloat(venueLng) || 77.0161
        }
      }
    };

    setLoading(true);
    try {
      await createEvent(updatedEventData);
      alert('Event created successfully!');
      // Reset form
      setEventData({
        title: '',
        description: '',
        eventType: 'Intra-college',
        venue: { building: '', room: '', coordinates: { lat: 11.0330, lng: 77.0161 } },
        registrationLastDate: '',
        registrationFields: []
      });
      setVenueLat('11.0330');
      setVenueLng('77.0161');
      navigate('/admin/dashboard');
    } catch (error) {
      console.error('Error creating event:', error);
      alert(error.response?.data?.error || 'Error creating event');
    } finally {
      setLoading(false);
    }
  };

  // Common KEC venues for suggestions
  const kecVenues = [
    'Computer Science Block',
    'ECE Block', 
    'Mechanical Block',
    'Civil Block',
    'Admin Block',
    'Library',
    'Auditorium',
    'Seminar Hall',
    'Sports Complex',
    'Cafeteria'
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/admin/dashboard')}
            className="flex items-center text-blue-600 hover:text-blue-800 mb-4"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </button>
          <h1 className="text-3xl font-bold text-gray-800">Create New Event</h1>
          <p className="text-gray-600 mt-2">
            Fill in the details below to create a new event for Kongu Engineering College
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Event Details Card */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Event Information</h2>
            
            <div className="space-y-6">
              {/* Event Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Event Title *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="Enter event title (e.g., Technical Symposium, Workshop on AI)"
                  value={eventData.title}
                  onChange={(e) => setEventData({...eventData, title: e.target.value})}
                />
              </div>

              {/* Event Type and Description Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Event Type *
                  </label>
                  <select
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                    value={eventData.eventType}
                    onChange={(e) => setEventData({...eventData, eventType: e.target.value})}
                  >
                    <option value="Intra-college">Intra-college</option>
                    <option value="Inter-college">Inter-college</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Registration Last Date *
                  </label>
                  <input
                    type="datetime-local"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={eventData.registrationLastDate}
                    onChange={(e) => setEventData({...eventData, registrationLastDate: e.target.value})}
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  rows={4}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="Enter detailed description about the event..."
                  value={eventData.description}
                  onChange={(e) => setEventData({...eventData, description: e.target.value})}
                />
              </div>
            </div>
          </div>

          {/* Venue Details Card */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Venue Details</h2>
            
            <div className="space-y-6">
              {/* Venue Building with Suggestions */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Venue Building *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    list="venue-suggestions"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    placeholder="Enter building name (e.g., Computer Science Block)"
                    value={eventData.venue.building}
                    onChange={(e) => setEventData({
                      ...eventData,
                      venue: {...eventData.venue, building: e.target.value}
                    })}
                  />
                  <datalist id="venue-suggestions">
                    {kecVenues.map((venue, index) => (
                      <option key={index} value={venue} />
                    ))}
                  </datalist>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Start typing and select from suggestions or enter custom building name
                </p>
              </div>

              {/* Room/Area */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Room/Area *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  placeholder="Enter room number or area (e.g., Room 101, Seminar Hall)"
                  value={eventData.venue.room}
                  onChange={(e) => setEventData({
                    ...eventData,
                    venue: {...eventData.venue, room: e.target.value}
                  })}
                />
              </div>

              {/* Coordinates */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Latitude (for navigation)
                  </label>
                  <input
                    type="number"
                    step="any"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    placeholder="Enter latitude"
                    value={venueLat}
                    onChange={(e) => setVenueLat(e.target.value)}
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Default: 11.0330 (KEC approximate)
                  </p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Longitude (for navigation)
                  </label>
                  <input
                    type="number"
                    step="any"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    placeholder="Enter longitude"
                    value={venueLng}
                    onChange={(e) => setVenueLng(e.target.value)}
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Default: 77.0161 (KEC approximate)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Fields Card */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Registration Form Fields</h2>
            <p className="text-gray-600 mb-6">
              Add custom fields that users will fill when registering for this event
            </p>

            {/* Add Field Form */}
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Field Name *
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., Full Name, Department"
                    value={fieldName}
                    onChange={(e) => setFieldName(e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Field Type *
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    value={fieldType}
                    onChange={(e) => setFieldType(e.target.value)}
                  >
                    <option value="text">Text</option>
                    <option value="number">Number</option>
                    <option value="email">Email</option>
                    <option value="dropdown">Dropdown</option>
                  </select>
                </div>
                
                {fieldType === 'dropdown' && (
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Options (comma separated) *
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="e.g., CSE, ECE, IT, MECH, CIVIL"
                      value={fieldOptions}
                      onChange={(e) => setFieldOptions(e.target.value)}
                    />
                  </div>
                )}
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="required-checkbox"
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    checked={isRequired}
                    onChange={(e) => setIsRequired(e.target.checked)}
                  />
                  <label htmlFor="required-checkbox" className="ml-2 block text-sm text-gray-700">
                    Required Field
                  </label>
                </div>
                
                <button
                  type="button"
                  onClick={handleAddField}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
                  disabled={!fieldName.trim()}
                >
                  Add Field
                </button>
              </div>
            </div>

            {/* Display Added Fields */}
            {eventData.registrationFields.length > 0 && (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Added Fields ({eventData.registrationFields.length})
                </h3>
                <div className="space-y-3">
                  {eventData.registrationFields.map((field, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <div>
                        <div className="flex items-center">
                          <span className="font-medium text-gray-900">{field.fieldName}</span>
                          <span className="ml-2 px-2 py-1 text-xs bg-gray-200 text-gray-800 rounded">
                            {field.fieldType}
                          </span>
                          {field.required && (
                            <span className="ml-2 px-2 py-1 text-xs bg-red-100 text-red-800 rounded">
                              Required
                            </span>
                          )}
                        </div>
                        {field.fieldType === 'dropdown' && field.options && (
                          <div className="mt-2">
                            <span className="text-sm text-gray-600">Options: </span>
                            {field.options.map((option, optIndex) => (
                              <span key={optIndex} className="inline-block ml-1 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                                {option}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeField(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate('/admin/dashboard')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="loader-small mr-2"></div>
                  Creating Event...
                </div>
              ) : (
                'Create Event'
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Add CSS for small loader */}
      <style jsx>{`
        .loader-small {
          width: 16px;
          height: 16px;
          border: 2px solid #fff;
          border-bottom-color: transparent;
          border-radius: 50%;
          display: inline-block;
          animation: rotation 1s linear infinite;
        }
        
        @keyframes rotation {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default CreateEvent;