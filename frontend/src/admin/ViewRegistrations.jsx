import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEventRegistrations, exportRegistrations } from '../services/api';

const ViewRegistrations = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    fetchRegistrations();
  }, [id]);

  const fetchRegistrations = async () => {
    try {
      const data = await getEventRegistrations(id);
      console.log('Registrations data:', data);
      setEvent(data.event);
      setRegistrations(data.registrations);
    } catch (error) {
      console.error('Error fetching registrations:', error);
      alert('Failed to load registrations');
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = async () => {
    setExporting(true);
    try {
      const response = await exportRegistrations(id);
      // Create blob and download
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `registrations-${event.title}-${Date.now()}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting CSV:', error);
      alert('Failed to export registrations');
    } finally {
      setExporting(false);
    }
  };

  // Helper function to get field value from userData (now an object)
  const getFieldValue = (registration, fieldName) => {
    // Check if userData is an object or array
    if (!registration.userData) return '';
    
    // If userData is an array of objects (fieldName, value)
    if (Array.isArray(registration.userData)) {
      const field = registration.userData.find(item => item.fieldName === fieldName);
      return field ? field.value : '';
    }
    
    // If userData is a plain object
    return registration.userData[fieldName] || '';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="loader"></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Event not found</h2>
        <button
          onClick={() => navigate('/admin/dashboard')}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {event.title} - Registrations
            </h1>
            <p className="text-gray-600">
              Total Registrations: {registrations.length}
            </p>
          </div>
          <div className="flex space-x-4">
            <button
              onClick={() => navigate('/admin/dashboard')}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
            >
              Back to Events
            </button>
            <button
              onClick={handleExportCSV}
              disabled={exporting || registrations.length === 0}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {exporting ? 'Exporting...' : 'Export CSV'}
            </button>
          </div>
        </div>
        
        {/* Event Info */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-blue-800">Event Type</h3>
            <p className="mt-1 text-lg font-semibold text-blue-900">
              {event.eventType}
            </p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-green-800">Venue</h3>
            <p className="mt-1 text-lg font-semibold text-green-900">
              {event.venue.building}, {event.venue.room}
            </p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="text-sm font-medium text-purple-800">Registration Closes</h3>
            <p className="mt-1 text-lg font-semibold text-purple-900">
              {new Date(event.registrationLastDate).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      {/* Registrations Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {registrations.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">No registrations yet</h3>
            <p className="mt-1 text-gray-500">No one has registered for this event yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    #
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Registration Date
                  </th>
                  {event.registrationFields.map((field, index) => (
                    <th key={index} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {field.fieldName}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {registrations.map((registration, index) => (
                  <tr key={registration._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(registration.registeredAt).toLocaleString()}
                    </td>
                    {event.registrationFields.map((field, fieldIndex) => (
                      <td key={fieldIndex} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {getFieldValue(registration, field.fieldName) || '-'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Registration Fields Info */}
      <div className="mt-8 bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Registration Form Fields</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {event.registrationFields.map((field, index) => (
            <div key={index} className="bg-white p-4 rounded border">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-medium text-gray-900">{field.fieldName}</h4>
                  <p className="text-sm text-gray-500">Type: {field.fieldType}</p>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${field.required ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                  {field.required ? 'Required' : 'Optional'}
                </span>
              </div>
              {field.fieldType === 'dropdown' && field.options && (
                <div className="mt-3">
                  <p className="text-sm text-gray-600 mb-1">Options:</p>
                  <div className="flex flex-wrap gap-1">
                    {field.options.map((option, optIndex) => (
                      <span key={optIndex} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                        {option}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    
    </div>
  );
};

export default ViewRegistrations;