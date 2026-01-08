import React, { useState } from 'react';
import './Modal.css';

const Modal = ({ isOpen, onClose, onSave, fields, title }) => {
  const initialFormData = fields.reduce((acc, field) => ({ ...acc, [field.name]: '' }), {});
  const [formData, setFormData] = useState(initialFormData);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setFormData(initialFormData); // Formani tozalash
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{title}</h2>
        <form onSubmit={handleSubmit} className="modal-form">
          
          {fields.map((field) => (
            <input 
              key={field.name}
              type={field.type || "text"} 
              name={field.name} 
              placeholder={field.placeholder} 
              value={formData[field.name]} 
              onChange={handleChange} 
              className="modal-input"
              required={field.required !== false}
            />
          ))}

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="modal-button cancel">
              Cancel
            </button>
            <button type="submit" className="modal-button save">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;