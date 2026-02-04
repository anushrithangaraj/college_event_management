import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // Attach user token as x-auth-token when present (for user actions)
    const userToken = localStorage.getItem('userToken');
    if (userToken) {
      config.headers['x-auth-token'] = userToken;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Admin authentication
export const loginAdmin = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  if (response.data.token) {
    localStorage.setItem('adminToken', response.data.token);
  }
  return response.data;
};

// Admin event operations
export const getAdminEvents = async () => {
  const response = await api.get('/admin/events');
  return response.data;
};

export const updateEvent = async (id, eventData) => {
  const response = await api.put(`/admin/events/${id}`, eventData);
  return response.data;
};

export const deleteEvent = async (id) => {
  const response = await api.delete(`/admin/events/${id}`);
  return response.data;
};

export const createEvent = async (eventData) => {
  const response = await api.post('/admin/events', eventData);
  return response.data;
};

export const getEventRegistrations = async (id) => {
  const response = await api.get(`/admin/events/${id}/registrations`);
  return response.data;
};

export const exportRegistrations = async (id) => {
  const response = await api.get(`/admin/events/${id}/export`, {
    responseType: 'blob'
  });
  return response;
};

// Public event operations
export const getEventsByType = async (eventType) => {
  const response = await api.get(`/events/type/${eventType}`);
  return response.data;
};

export const getEventById = async (id) => {
  const response = await api.get(`/events/${id}`);
  return response.data;
};
export const registerForEvent = async (id, formData) => {
  try {
    console.log('Sending registration data:', { id, formData });
    const response = await api.post(`/events/${id}/register`, formData);
    console.log('Registration response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Registration API error:', {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });
    throw error;
  }
};
export default api;