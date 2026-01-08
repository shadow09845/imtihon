import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css'; 
import img1 from '../assets/karti.png'

const Sidebar = ({ userInfo = {}, onLogout }) => {
  return (
    <div className="sidebar-container">
      <div>
        <h1 className="logo-title-sidebar">
          <span className="logo-line"></span> 
          CRUD OPERATIONS
        </h1>
        
        {/* Profil bloki */}
        <div className="profile-block">
            <img src={img1} alt="Profile" className="profile-img"/>
            <h4 className="profile-name">{userInfo.name || "Admin User"}</h4>
            <p className="profile-role">{userInfo.role || "Admin"}</p>
        </div>

        {/* Navigatsiya Havolalari */}
        <nav className="sidebar-nav">
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>🏠 Home</NavLink>
          <NavLink to="/course" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>📘 Course</NavLink>
          <NavLink to="/students" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>🎓 Students</NavLink>
          <NavLink to="/payment" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>💲 Payment</NavLink>
          <NavLink to="/report" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>📈 Report</NavLink>
          <NavLink to="/settings" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>⚙️ Settings</NavLink>
        </nav>
      </div>

      {/* Logout tugmasi */}
      <button onClick={onLogout} className="logout-button">
        ➡️ Logout
      </button>
    </div>
  );
};

export default Sidebar;