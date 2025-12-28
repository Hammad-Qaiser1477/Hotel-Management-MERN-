import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  // Check karo ke browser mein token hai ya nahi?
  const token = localStorage.getItem('token');

  if (!token) {
    // Agar token nahi hai, to user ko Login page par bhej do
    return <Navigate to="/login" replace />;
  }

  // Agar token hai, to jo page maanga hai wo dikha do (e.g., Home, Rooms)
  return children;
};

export default ProtectedRoute;