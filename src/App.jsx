import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Pages
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Students from './pages/Students.jsx';
import Course from './pages/Course.jsx';
import Settings from './pages/Settings.jsx'; 

// Components
import ProtectedRoute from './Components/ProtectedRoute';

function App() {
  
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const handleLogout = () => {
    setIsLoggedIn(false);
  };
  


  return (
    <BrowserRouter>
      <Routes>

        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
      
        <Route element={<ProtectedRoute isLoggedIn={isLoggedIn} />}>
          
          <Route path="/dashboard" element={<Dashboard onLogout={handleLogout} />} />
          <Route path="/students" element={<Students onLogout={handleLogout} />} />
          <Route path="/course" element={<Course onLogout={handleLogout} />} />
          <Route path="/settings" element={<Settings onLogout={handleLogout} />} />
        
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>

        <Route path="*" element={<h1>404 Sahifa topilmadi</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;