import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getEventById, updateEvent } from '../services/api';

const EditEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [eventData, setEventData] = useState(null);
  const [venueLat, setVenueLat] = useState('11.0330');
  const [venueLng, setVenueLng] = useState('77.0161');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      const evt = await getEventById(id);
      setEventData({
        title: evt.title || '',
        description: evt.description || '',
        eventType: evt.eventType || 'Intra-college',
        venue: evt.venue || { building: '', room: '', coordinates: { lat: 11.0330, lng: 77.0161 } },
        registrationLastDate: evt.registrationLastDate ? new Date(evt.registrationLastDate).toISOString().slice(0,16) : '',
        registrationFields: evt.registrationFields || []
      });
      setVenueLat(evt.venue?.coordinates?.lat?.toString() || '11.0330');
      setVenueLng(evt.venue?.coordinates?.lng?.toString() || '77.0161');
    } catch (error) {
      console.error('Failed to load event for edit', error);
      alert('Failed to load event');
      navigate('/admin/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!eventData.title.trim() || !eventData.description.trim()) {
      alert('Please fill title and description');
      return;
    }

    const updatedEventData = {
      ...eventData,
      venue: {
        ...eventData.venue,
        coordinates: { lat: parseFloat(venueLat) || 11.0330, lng: parseFloat(venueLng) || 77.0161 }
      }
    };

    try {
      await updateEvent(id, updatedEventData);
      alert('Event updated successfully');
      navigate('/admin/dashboard');
    } catch (error) {
      console.error('Update failed', error);
      alert(error.response?.data?.error || 'Update failed');
    }
  };

  const handleFieldChange = (index, changes) => {
    const updatedFields = [...(eventData.registrationFields || [])];
    updatedFields[index] = { ...updatedFields[index], ...changes };
    setEventData({ ...eventData, registrationFields: updatedFields });
  };

  const addField = (field) => {
    setEventData({ ...eventData, registrationFields: [...(eventData.registrationFields || []), field] });
  };

  const removeField = (index) => {
    const updated = [...eventData.registrationFields];
    updated.splice(index, 1);
    setEventData({ ...eventData, registrationFields: updated });
  };

  if (loading || !eventData) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-6">
          <button onClick={() => navigate('/admin/dashboard')} className="text-blue-600 hover:text-blue-800 mb-4">&larr; Back</button>
          <h1 className="text-2xl font-bold">Edit Event</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-lg p-6">
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input value={eventData.title} onChange={(e) => setEventData({...eventData, title: e.target.value})} className="w-full px-3 py-2 border rounded mt-2" />

            <label className="block text-sm font-medium text-gray-700 mt-4">Description</label>
            <textarea value={eventData.description} onChange={(e) => setEventData({...eventData, description: e.target.value})} className="w-full px-3 py-2 border rounded mt-2" rows={4} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Event Type</label>
                <select value={eventData.eventType} onChange={(e) => setEventData({...eventData, eventType: e.target.value})} className="w-full px-3 py-2 border rounded mt-2">
                  <option value="Intra-college">Intra-college</option>
                  <option value="Inter-college">Inter-college</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Registration Last Date</label>
                <input type="datetime-local" value={eventData.registrationLastDate} onChange={(e) => setEventData({...eventData, registrationLastDate: e.target.value})} className="w-full px-3 py-2 border rounded mt-2" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Venue Building</label>
                <input value={eventData.venue.building} onChange={(e) => setEventData({...eventData, venue: {...eventData.venue, building: e.target.value}})} className="w-full px-3 py-2 border rounded mt-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Venue Room</label>
                <input value={eventData.venue.room} onChange={(e) => setEventData({...eventData, venue: {...eventData.venue, room: e.target.value}})} className="w-full px-3 py-2 border rounded mt-2" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Latitude</label>
                <input value={venueLat} onChange={(e) => setVenueLat(e.target.value)} className="w-full px-3 py-2 border rounded mt-2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Longitude</label>
                <input value={venueLng} onChange={(e) => setVenueLng(e.target.value)} className="w-full px-3 py-2 border rounded mt-2" />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded">Update Event</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEvent;
