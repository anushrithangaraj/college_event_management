import React, { useState, useEffect } from 'react';

const MapComponent = ({ destination, onLocationUpdate }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getUserLocation();
    // Update location every 30 seconds
    const interval = setInterval(getUserLocation, 30000);
    return () => clearInterval(interval);
  }, []);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy
          };
          setUserLocation(location);
          setError(null);
          if (onLocationUpdate) {
            onLocationUpdate(location);
          }
        },
        (err) => {
          setError(`Error getting location: ${err.message}`);
          console.error('Geolocation error:', err);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      setError('Geolocation is not supported by your browser');
    }
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const getDirections = () => {
    if (userLocation && destination) {
      const url = `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${destination.lat},${destination.lng}&travelmode=walking`;
      window.open(url, '_blank');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Live Navigation</h3>
        <button
          onClick={getUserLocation}
          className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
        >
          Refresh Location
        </button>
      </div>

      {error ? (
        <div className="bg-red-50 border border-red-200 rounded-md p-4 mb-4">
          <p className="text-red-700">{error}</p>
          <p className="text-sm text-red-600 mt-1">
            Please enable location services to use navigation features
          </p>
        </div>
      ) : !userLocation ? (
        <div className="text-center py-8">
          <div className="loader mx-auto"></div>
          <p className="mt-4 text-gray-600">Getting your location...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Your Location</h4>
              <p className="text-gray-900">
                Lat: {userLocation.lat.toFixed(6)}<br />
                Lng: {userLocation.lng.toFixed(6)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Accuracy: ±{userLocation.accuracy?.toFixed(1) || 'Unknown'} meters
              </p>
            </div>
            
            {destination && (
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Event Venue</h4>
                <p className="text-gray-900">
                  Lat: {destination.lat.toFixed(6)}<br />
                  Lng: {destination.lng.toFixed(6)}
                </p>
                <p className="text-lg font-semibold text-blue-700 mt-2">
                  Distance: {calculateDistance(
                    userLocation.lat,
                    userLocation.lng,
                    destination.lat,
                    destination.lng
                  ).toFixed(2)} km
                </p>
              </div>
            )}
          </div>

          {destination && (
            <div className="space-y-4">
              <button
                onClick={getDirections}
                className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                Open in Google Maps
              </button>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
                <h4 className="text-sm font-medium text-yellow-800 mb-2">Navigation Instructions</h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Location updates every 30 seconds</li>
                  <li>• Click "Refresh Location" for manual update</li>
                  <li>• Use "Open in Google Maps" for turn-by-turn directions</li>
                  <li>• Ensure location services are enabled</li>
                </ul>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default MapComponent;