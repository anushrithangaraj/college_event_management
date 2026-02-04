import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { isAuthenticated } from './services/auth';

// User Components
import Home from './user/Home';
import EventDetails from './user/EventDetails';
import EventNavigation from './user/EventNavigation';
import UserLogin from './user/UserLogin';
import UserDashboardIntegrated from './user/UserDashboardIntegrated';

// Admin Components
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';
import CreateEvent from './admin/CreateEvent';
import EditEvent from './admin/EditEvent';
import ViewRegistrations from './admin/ViewRegistrations';

// Protected Route Components
const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes - Homepage with Login Options */}
          <Route path="/" element={<Home />} />
          <Route path="/user/login" element={<UserLogin />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          
          {/* Event Details (Accessible from dashboard) */}
          <Route path="/events/details/:id" element={<EventDetails />} />
          <Route path="/events/navigate/:id" element={<EventNavigation />} />
          
          {/* User Dashboard - All browsing happens here */}
          <Route path="/user/dashboard" element={<UserDashboardIntegrated />} />
          
          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/events/create"
            element={
              <ProtectedRoute>
                <CreateEvent />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/events/:id/registrations"
            element={
              <ProtectedRoute>
                <ViewRegistrations />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/events/:id/edit"
            element={
              <ProtectedRoute>
                <EditEvent />
              </ProtectedRoute>
            }
          />

          {/* Redirects */}
          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
          <Route path="/user" element={<Navigate to="/user/login" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;