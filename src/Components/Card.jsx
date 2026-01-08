import React from 'react';
import './Card.css';

const Card = ({ title, count, icon, bgColor, iconColor }) => {
  return (
    <div className="card-container" style={{ backgroundColor: bgColor }}>
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
        <span className="card-icon" style={{ color: iconColor }}>{icon}</span>
      </div>
      <p className="card-count">{count}</p>
    </div>
  );
};

export default Card;