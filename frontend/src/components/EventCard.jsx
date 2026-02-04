import React from 'react';
import { useNavigate } from 'react-router-dom';

const EventCard = ({ event }) => {
  const navigate = useNavigate();
  const isRegistrationOpen = new Date(event.registrationLastDate) > new Date();

  const handleViewDetails = () => {
    navigate(`/events/details/${event._id}`);
  };

  const handleViewLocation = () => {
    navigate(`/events/navigate/${event._id}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-200">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${event.eventType === 'Intra-college' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
              {event.eventType}
            </span>
            <h3 className="mt-2 text-xl font-bold text-gray-900 line-clamp-1">
              {event.title}
            </h3>
          </div>
          {!isRegistrationOpen && (
            <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded">
              Closed
            </span>
          )}
        </div>

        <p className="text-gray-600 mb-4 line-clamp-2">
          {event.description}
        </p>

        <div className="space-y-3 mb-6">
          <div className="flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span>{event.venue.building}, {event.venue.room}</span>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>Register by: {new Date(event.registrationLastDate).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={handleViewDetails}
            className="flex-1 px-4 py-2 bg-blue-600 text-white text-center font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            View Details
          </button>
          <button
            onClick={handleViewLocation}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 text-center font-medium rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
          >
            View Location
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;