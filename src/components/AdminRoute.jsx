import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// Компонент для захисту роутів, доступних тільки адміністраторам
const AdminRoute = ({ children }) => {
  const { currentUser, isUserAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '80vh'
      }}>
        <p>Завантаження...</p>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" />;
  }

  return isUserAdmin ? children : <Navigate to="/dashboard" />;
};

export default AdminRoute;
