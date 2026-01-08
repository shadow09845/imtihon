import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ isLoggedIn }) => {
  // Agar foydalanuvchi tizimga kirmagan bo'lsa, /login ga yo'naltiradi
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // Aks holda, so'ralgan sahifani ko'rsatadi
  return <Outlet />;
};

export default ProtectedRoute;