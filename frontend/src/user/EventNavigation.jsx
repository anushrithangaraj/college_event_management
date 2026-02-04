import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getEventById } from '../services/api';

const EventNavigation = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [distance, setDistance] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvent();
    getUserLocation();
  }, []);

  const fetchEvent = async () => {
    try {
      const eventData = await getEventById(id);
      setEvent(eventData);
    } catch (error) {
      console.error('Error fetching event:', error);
    }
  };

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLoading(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          setLoading(false);
        },
        { enableHighAccuracy: true }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
      setLoading(false);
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

  useEffect(() => {
    if (userLocation && event?.venue?.coordinates) {
      const dist = calculateDistance(
        userLocation.lat,
        userLocation.lng,
        event.venue.coordinates.lat,
        event.venue.coordinates.lng
      );
      setDistance(dist.toFixed(2));
    }
  }, [userLocation, event]);

  if (loading) return <div className="text-center py-12">Loading navigation...</div>;
  if (!event) return <div className="text-center py-12">Event not found</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Navigation to {event.title}
          </h1>
          <p className="text-gray-600 mb-4">
            Venue: {event.venue.building}, {event.venue.room}
          </p>
          
          {userLocation && distance && (
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Current Location</p>
                  <p className="font-medium">
                    {userLocation.lat.toFixed(6)}, {userLocation.lng.toFixed(6)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Distance to Venue</p>
                  <p className="text-2xl font-bold text-blue-600">{distance} km</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Map Container */}
        <div className="bg-white rounded-lg shadow overflow-hidden mb-6">
          <div className="h-96 relative">
            {userLocation && event.venue.coordinates ? (
              <>
                {/* In a real app, you would integrate Google Maps API here */}
                <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 text-gray-400">
                      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                          d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                      </svg>
                    </div>
                    <p className="text-gray-600 mb-2">Live Navigation Map</p>
                    <p className="text-sm text-gray-500">
                      Google Maps integration would show real-time route from your location
                      to {event.venue.building}
                    </p>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-center">
                        <div className="w-4 h-4 bg-blue-500 rounded-full mr-2"></div>
                        <span className="text-sm">Your Location</span>
                      </div>
                      <div className="flex items-center justify-center">
                        <div className="w-4 h-4 bg-red-500 rounded-full mr-2"></div>
                        <span className="text-sm">Event Venue</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Simulated route line */}
                <div className="absolute top-0 left-0 w-full h-full">
                  <svg className="w-full h-full">
                    <line 
                      x1="20%" y1="80%" 
                      x2="80%" y2="20%" 
                      stroke="#3B82F6" 
                      strokeWidth="3" 
                      strokeDasharray="5,5"
                    />
                    <circle cx="20%" cy="80%" r="8" fill="#3B82F6" />
                    <circle cx="80%" cy="20%" r="8" fill="#EF4444" />
                  </svg>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-500">Unable to load navigation data</p>
              </div>
            )}
          </div>
        </div>

        {/* Directions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Directions</h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-blue-600 font-bold">1</span>
              </div>
              <p>Start from your current location</p>
            </div>
            
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-blue-600 font-bold">2</span>
              </div>
              <p>Head towards {event.venue.building} building</p>
            </div>
            
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-blue-600 font-bold">3</span>
              </div>
              <p>Look for room {event.venue.room}</p>
            </div>
            
            {distance && (
              <div className="flex items-start">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-blue-600 font-bold">4</span>
                </div>
                <p>Estimated walking time: {(distance * 15).toFixed(0)} minutes</p>
              </div>
            )}
          </div>

          <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> For complete Google Maps integration, you would need to:
            </p>
            <ul className="text-sm text-yellow-800 mt-2 space-y-1">
              <li>• Obtain Google Maps API key</li>
              <li>• Add @react-google-maps/api package</li>
              <li>• Implement DirectionsService and DirectionsRenderer</li>
              <li>• Handle real-time location updates</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventNavigation;