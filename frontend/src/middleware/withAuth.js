import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const withAuth = (Component) => {
  return (props) => {
    const { user, loading } = useAuth();
    const navigate = useNavigate();

    if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="loader"></div>
        </div>
      );
    }

    if (!user) {
      navigate('/user/login');
      return null;
    }

    return <Component {...props} />;
  };
};