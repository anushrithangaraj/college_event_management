import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAdminEvents, deleteEvent } from '../services/api';
import { getCurrentAdmin, logout } from '../services/auth';

const AdminDashboard = () => {
  const [events, setEvents] = useState([]);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, intraCollege: 0, interCollege: 0, active: 0 });
  const navigate = useNavigate();

  useEffect(() => { fetchDashboardData(); }, []);

  const fetchDashboardData = async () => {
    try {
      const [eventsData, adminData] = await Promise.all([getAdminEvents(), getCurrentAdmin()]);
      setEvents(eventsData);
      setAdmin(adminData);
      const intraCollege = eventsData.filter(e => e.eventType === 'Intra-college').length;
      const interCollege = eventsData.filter(e => e.eventType === 'Inter-college').length;
      const active = eventsData.filter(e => new Date(e.registrationLastDate) > new Date()).length;
      setStats({ total: eventsData.length, intraCollege, interCollege, active });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      alert('Failed to load dashboard data');
    } finally { setLoading(false); }
  };

  const handleLogout = () => { logout(); };

  if (loading) return <div className="flex justify-center items-center h-screen"><div className="loader"></div></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">KEC Events Admin Dashboard</h1>
              {admin && <p className="text-gray-600">Welcome, {admin.department} ({admin.email})</p>}
            </div>
            <div className="flex items-center space-x-4">
              <button onClick={() => navigate('/admin/events/create')} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Create Event</button>
              <button onClick={handleLogout} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">Logout</button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6"><div className="flex items-center"><div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4"><svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div><div><p className="text-2xl font-bold text-gray-800">{stats.total}</p><p className="text-sm text-gray-600">Total Events</p></div></div></div>
          <div className="bg-white rounded-lg shadow p-6"><div className="flex items-center"><div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4"><svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg></div><div><p className="text-2xl font-bold text-gray-800">{stats.intraCollege}</p><p className="text-sm text-gray-600">Intra-College Events</p></div></div></div>
          <div className="bg-white rounded-lg shadow p-6"><div className="flex items-center"><div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4"><svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg></div><div><p className="text-2xl font-bold text-gray-800">{stats.interCollege}</p><p className="text-sm text-gray-600">Inter-College Events</p></div></div></div>
          <div className="bg-white rounded-lg shadow p-6"><div className="flex items-center"><div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mr-4"><svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div><div><p className="text-2xl font-bold text-gray-800">{stats.active}</p><p className="text-sm text-gray-600">Active Registrations</p></div></div></div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200"><div className="flex justify-between items-center"><h2 className="text-xl font-semibold text-gray-800">Your Events</h2><button onClick={fetchDashboardData} className="px-4 py-2 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200">Refresh List</button></div></div>

          {events.length === 0 ? (
            <div className="text-center py-12"><svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg><h3 className="mt-4 text-lg font-medium text-gray-900">No events created yet</h3><p className="mt-1 text-gray-500">Get started by creating your first event.</p><div className="mt-6"><Link to="/admin/events/create" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">Create Your First Event</Link></div></div>
          ) : (
            <div className="overflow-x-auto"><table className="min-w-full divide-y divide-gray-200"><thead className="bg-gray-50"><tr><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Event Title</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Venue</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration Deadline</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th><th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th></tr></thead><tbody className="bg-white divide-y divide-gray-200">
              {events.map((event) => (
                <tr key={event._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4"><div><div className="font-medium text-gray-900">{event.title}</div><div className="text-sm text-gray-500 line-clamp-1">{event.description}</div></div></td>
                  <td className="px-6 py-4 whitespace-nowrap"><span className={`px-2 py-1 text-xs rounded-full ${event.eventType === 'Intra-college' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>{event.eventType}</span></td>
                  <td className="px-6 py-4 whitespace-nowrap"><div className="text-sm text-gray-900">{event.venue.building}</div><div className="text-sm text-gray-500">{event.venue.room}</div></td>
                  <td className="px-6 py-4 whitespace-nowrap"><div className="text-sm text-gray-900">{new Date(event.registrationLastDate).toLocaleDateString()}</div><div className={`text-xs ${new Date(event.registrationLastDate) > new Date() ? 'text-green-600' : 'text-red-600'}`}>{new Date(event.registrationLastDate) > new Date() ? 'Open' : 'Closed'}</div></td>
                  <td className="px-6 py-4 whitespace-nowrap">{new Date(event.registrationLastDate) > new Date() ? (<span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">Active</span>) : (<span className="px-2 py-1 text-xs bg-gray-100 text-gray-800 rounded-full">Completed</span>)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium"><div className="flex space-x-2"><Link to={`/admin/events/${event._id}/registrations`} className="text-blue-600 hover:text-blue-900">View Registrations</Link><Link to={`/events/${event._id}`} className="text-gray-600 hover:text-gray-900" target="_blank"></Link><Link to={`/admin/events/${event._id}/edit`} className="text-indigo-600 hover:text-indigo-900">Edit</Link><button onClick={async () => { if (!window.confirm('Delete this event? This will remove all registrations.')) return; try { await deleteEvent(event._id); fetchDashboardData(); alert('Event deleted'); } catch (err) { console.error('Delete failed', err); alert(err.response?.data?.error || 'Delete failed'); } }} className="text-red-600 hover:text-red-800">Delete</button></div></td>
                </tr>
              ))}
            </tbody></table></div>
          )}

        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 rounded-lg p-6"><h3 className="text-lg font-semibold text-blue-800 mb-3">Create Event</h3><p className="text-blue-700 mb-4">Create a new event with custom registration fields and venue details.</p><Link to="/admin/events/create" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">Go to Create Event<svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></Link></div>
          <div className="bg-green-50 rounded-lg p-6"><h3 className="text-lg font-semibold text-green-800 mb-3">View Public Site</h3><p className="text-green-700 mb-4">See how your events appear to users on the public website.</p><Link to="/" target="_blank" className="inline-flex items-center text-green-600 hover:text-green-800 font-medium">Visit Public Site<svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg></Link></div>
          <div className="bg-purple-50 rounded-lg p-6"><h3 className="text-lg font-semibold text-purple-800 mb-3">Admin Help</h3><p className="text-purple-700 mb-4">Need help? Check out the admin guide and documentation.</p><button className="inline-flex items-center text-purple-600 hover:text-purple-800 font-medium">Open Help Guide<svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></button></div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;