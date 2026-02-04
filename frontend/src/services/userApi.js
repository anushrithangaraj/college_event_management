import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const userApi = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
userApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('userToken');
    if (token) {
      config.headers['x-auth-token'] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// User authentication
export const registerUser = async (userData) => {
  const response = await userApi.post('/users/register', userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await userApi.post('/users/login', credentials);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await userApi.get('/users/me');
  return response.data;
};

export const getUserRegistrations = async () => {
  const response = await userApi.get('/users/my-registrations');
  // backend returns an array of registrations; some responses may wrap it in an object
  return response.data.registrations || response.data || [];
};

export const updateProfile = async (profileData) => {
  const response = await userApi.put('/users/profile', profileData);
  return response.data;
};

export default userApi;