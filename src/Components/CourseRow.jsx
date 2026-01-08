import React from 'react';
import './CourseRow.css';

const CourseRow = ({ course, onDelete, onEdit }) => {
    return (
        <div className="course-row">
            <span>{course.category}</span>
            <span>{course.price}</span>
            <span>{course.duration}</span>
            <span>{course.startDate}</span>
            <span>{course.teacher}</span>
            <div className="course-actions">
                <button onClick={() => onEdit(course)} className="action-button edit">✏️</button>
                <button onClick={() => onDelete(course.id)} className="action-button delete">🗑️</button>
            </div>
        </div>
    );
};

export default CourseRow;