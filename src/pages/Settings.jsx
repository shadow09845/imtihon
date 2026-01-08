import React from 'react';
import Sidebar from '../Components/Sidebar.jsx';
import Navbar from '../Components/Navbar.jsx';
import './Settings.css'; // Agar CSS faylini yaratgan bo'lsangiz

// "Settings" funksiya komponentini yaratamiz
const Settings = ({ onLogout }) => {
    return (
        <div className="page-layout">
            <Sidebar onLogout={onLogout} />
            <div className="main-content">
                <Navbar />
                <div className="settings-container">
                    <h1>⚙️ Settings Page</h1>
                    <p>Bu yerda tizim sozlamalari joylashadi.</p>
                </div>
            </div>
        </div>
    );
};

// Eng muhimi: Komponentni 'default' sifatida tashqariga chiqaramiz
export default Settings;