import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { PublicRouteProps } from '../../types';
import LoadingSpinner from '../ui/LoadingSpinner';

const PublicRoute: React.FC<PublicRouteProps> = ({ children }) => {
  const { authState } = useAuth();
  const { isAuthenticated, loading } = authState;

  if (loading) {
    return <LoadingSpinner />;
  }

  return isAuthenticated ? <Navigate to="/dashboard" /> : <>{children}</>;
};

export default PublicRoute;