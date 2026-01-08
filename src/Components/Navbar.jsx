import React from 'react';
import './Navbar.css';

const Navbar = () => {
    return (
        <div className="navbar-container">
            <div className="navbar-search">
                <input type="text" placeholder="Search..." className="search-input" />
                <button className="search-button">🔍</button>
            </div>
            <div className="navbar-icons">
                <span className="icon">🔔</span>
                <span className="icon">ⓘ</span>
            </div>
        </div>
    );
};

export default Navbar;