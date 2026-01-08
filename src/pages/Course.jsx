import React, { useState, useEffect } from 'react';
import Sidebar from '../Components/Sidebar';
import Navbar from '../Components/Navbar';
import Modal from '../Components/Modal'; 
import CourseRow from '../Components/CourseRow'; 
import coursesList from '../api/coursesData.json';
import './Students.css'; // Umumiy uslublar uchun

const Course = ({ onLogout }) => {
  const [courses, setCourses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setCourses(coursesList);
      setLoading(false);
    }, 500); 
  }, []);

  const courseFields = [
      { name: 'category', placeholder: 'Category', required: true },
      { name: 'price', placeholder: 'Price per month', required: true },
      { name: 'duration', placeholder: 'Duration (e.g., 12 month)' },
      { name: 'startDate', placeholder: 'Start Date (e.g., 12.02.2025)' },
      { name: 'teacher', placeholder: 'Teacher Name' },
  ];

  const addNewCourse = (newCourseData) => {
    const newCourse = {
      ...newCourseData,
      id: Date.now(), 
    };
    setCourses([newCourse, ...courses]); 
    setIsModalOpen(false);
  };
  
  // CRUD Delete funksiyasi
  const deleteCourse = (id) => {
      if (window.confirm("Rostdan ham bu kursni o'chirmoqchimisiz?")) {
          setCourses(courses.filter(course => course.id !== id));
      }
  };


  if (loading) return <div className="loading-state">Kurslar ro'yxati yuklanmoqda...</div>;

  return (
    <div className="page-layout">
      <Sidebar onLogout={onLogout} />
      
      <div className="main-content">
        <Navbar />

        <div className="list-container">
            <div className="list-header">
                <h1 className="list-title">Course List</h1>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="add-new-button"
                >
                  ADD NEW COURSE
                </button>
            </div>
            
            {/* Jadval Sarlavhalari */}
            <div className="list-table-header course-table-header">
                <span>Category</span>
                <span>Price per month</span>
                <span>Duration</span>
                <span>Start Date</span>
                <span>Teacher</span>
                <span className="actions-header">Actions</span>
            </div>
            
            {/* Kurslar Ro'yxati */}
            <div className="list-table-body">
                {courses.map((course) => (
                    <CourseRow 
                        key={course.id} 
                        course={course} 
                        onDelete={deleteCourse}
                        onEdit={() => alert("Edit funksiyasi hali yo'q.")}
                    />
                ))}
            </div>
        </div>

        {/* Modal Komponenti */}
        <Modal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onSave={addNewCourse} 
          fields={courseFields}
          title="ADD NEW COURSE"
        />
      </div>
    </div>
  );
};

export default Course;