import React from 'react';
import './StudentRow.css';

const StudentRow = ({ student, onDelete, onEdit }) => {
    return (
        <div className="student-row">
            <div className="student-info">
                <img src={student.photoUrl} alt={student.name} className="student-photo" />
                <span>{student.name}</span>
            </div>
            <span>{student.email}</span>
            <span>{student.phone}</span>
            <span>{student.enrollNumber}</span>
            <span>{student.dateOfAdmission}</span>
            <div className="student-actions">
                <button onClick={() => onEdit(student)} className="action-button edit">✏️</button>
                <button onClick={() => onDelete(student.id)} className="action-button delete">🗑️</button>
            </div>
        </div>
    );
};

export default StudentRow;