import api from './api';

// Check if admin is authenticated
export const isAuthenticated = () => {
  const token = localStorage.getItem('adminToken');
  return !!token;
};

// Get current admin token
export const getToken = () => {
  return localStorage.getItem('adminToken');
};

// Get current admin data from backend
export const getCurrentAdmin = async () => {
  try {
    const response = await api.get('/auth/me');
    return response.data;
  } catch (error) {
    // Clear invalid token
    if (error.response?.status === 401) {
      logout();
    }
    throw error;
  }
};

// Logout admin
export const logout = () => {
  localStorage.removeItem('adminToken');
  // Redirect to login page
  window.location.href = '/';
};

// Check token expiration
export const checkTokenExpiration = () => {
  const token = getToken();
  if (!token) return false;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 > Date.now();
  } catch (error) {
    return false;
  }
};

// Setup axios interceptor to handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = error.config?.url || '';

    // Don't auto-logout for failed login attempts so the login UI can show the error
    if (status === 401 && !requestUrl.endsWith('/auth/login')) {
      logout();
    }

    return Promise.reject(error);
  }
);