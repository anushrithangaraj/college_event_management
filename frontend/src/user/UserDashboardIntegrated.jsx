import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getUserRegistrations } from '../services/userApi';
import { getEventsByType } from '../services/api';
import EventCard from '../components/EventCard';

const UserDashboardIntegrated = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('browse');
  const [registrations, setRegistrations] = useState([]);
  const [events, setEvents] = useState([]);
  const [eventType, setEventType] = useState('Intra-college');
  const [loading, setLoading] = useState(false);
  const [regLoading, setRegLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchRegistrations();
      fetchEvents();
    }
  }, [user, eventType]);

  const fetchRegistrations = async () => {
    try {
      setRegLoading(true);
      const data = await getUserRegistrations();
      setRegistrations(data);
    } catch (error) {
      console.error('Error fetching registrations:', error);
    } finally {
      setRegLoading(false);
    }
  };

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await getEventsByType(eventType);
      setEvents(data);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Please login first</h2>
          <button
            onClick={() => navigate('/user/login')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Welcome, {user.name}
              </h1>
              <p className="text-gray-600">
                {user.department} • Year {user.year} • {user.studentId}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{registrations.length}</p>
                <p className="text-sm text-gray-600">Total Registrations</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">
                  {registrations.filter(r => new Date(r.event?.registrationLastDate) > new Date()).length}
                </p>
                <p className="text-sm text-gray-600">Upcoming Events</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">
                  {new Set(registrations.map(r => r.event?.eventType)).size}
                </p>
                <p className="text-sm text-gray-600">Event Types</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('browse')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${activeTab === 'browse' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                Browse Events
              </button>
              <button
                onClick={() => setActiveTab('my-events')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${activeTab === 'my-events' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                My Registrations ({registrations.length})
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={`py-4 px-6 text-sm font-medium border-b-2 ${activeTab === 'profile' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                Profile
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* Browse Events Tab */}
            {activeTab === 'browse' && (
              <div>
                {/* Event Type Selection */}
                <div className="mb-6">
                  <div className="flex space-x-4">
                    <button
                      onClick={() => setEventType('Intra-college')}
                      className={`px-6 py-3 rounded-lg font-medium ${eventType === 'Intra-college' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                      Intra-College Events
                    </button>
                    <button
                      onClick={() => setEventType('Inter-college')}
                      className={`px-6 py-3 rounded-lg font-medium ${eventType === 'Inter-college' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                      Inter-College Events
                    </button>
                  </div>
                </div>

                {/* Events Grid */}
                {loading ? (
                  <div className="text-center py-12">
                    <div className="loader mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading events...</p>
                  </div>
                ) : events.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="mt-4 text-lg font-medium text-gray-900">No events found</h3>
                    <p className="mt-1 text-gray-500">No {eventType.toLowerCase()} events available at the moment.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {events.map((event) => (
                      <EventCard key={event._id} event={event} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* My Registrations Tab */}
            {activeTab === 'my-events' && (
              <div>
                {regLoading ? (
                  <div className="text-center py-12">
                    <div className="loader mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading your registrations...</p>
                  </div>
                ) : registrations.length === 0 ? (
                  <div className="text-center py-12">
                    <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <h3 className="mt-4 text-lg font-medium text-gray-900">No registrations yet</h3>
                    <p className="mt-1 text-gray-500">You haven't registered for any events yet.</p>
                    <div className="mt-6">
                      <button
                        onClick={() => setActiveTab('browse')}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                      >
                        Browse Events
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {registrations.map((registration) => (
                      <div key={registration._id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="flex items-center mb-3">
                              <span className={`px-3 py-1 text-xs font-medium rounded-full ${registration.event?.eventType === 'Intra-college' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                                {registration.event?.eventType}
                              </span>
                              <span className={`ml-3 px-3 py-1 text-xs rounded-full ${new Date(registration.event?.registrationLastDate) > new Date() ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                {new Date(registration.event?.registrationLastDate) > new Date() ? 'Upcoming' : 'Completed'}
                              </span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{registration.event?.title}</h3>
                            <p className="text-gray-600 mt-2">{registration.event?.description}</p>
                            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <p className="text-gray-500">Venue</p>
                                <p className="font-medium">{registration.event?.venue?.building}, {registration.event?.venue?.room}</p>
                              </div>
                              <div>
                                <p className="text-gray-500">Registered on</p>
                                <p className="font-medium">{new Date(registration.registeredAt).toLocaleDateString()}</p>
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => navigate(`/events/details/${registration.event?._id}`)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                          >
                            View Event
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="max-w-2xl">
                <h3 className="text-lg font-medium text-gray-900 mb-6">Profile Information</h3>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Full Name</label>
                      <div className="mt-1 p-3 bg-gray-50 rounded-md border border-gray-300">
                        {user.name}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Student ID</label>
                      <div className="mt-1 p-3 bg-gray-50 rounded-md border border-gray-300">
                        {user.studentId}
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <div className="mt-1 p-3 bg-gray-50 rounded-md border border-gray-300">
                      {user.email}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Department</label>
                      <div className="mt-1 p-3 bg-gray-50 rounded-md border border-gray-300">
                        {user.department}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Year</label>
                      <div className="mt-1 p-3 bg-gray-50 rounded-md border border-gray-300">
                        Year {user.year}
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                    <div className="mt-1 p-3 bg-gray-50 rounded-md border border-gray-300">
                      {user.phone}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboardIntegrated;