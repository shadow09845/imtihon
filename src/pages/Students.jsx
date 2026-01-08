import React, { useState, useEffect } from 'react';
import Sidebar from '../Components/Sidebar';
import Navbar from '../Components/Navbar';
import Modal from '../Components/Modal'; 
import StudentRow from '../Components/StudentRow'; 
import studentsList from '../api/studentsData.json';
import './Students.css'; 

const Students = ({ onLogout }) => {
  const [students, setStudents] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setStudents(studentsList);
      setLoading(false);
    }, 500); 
  }, []);

  const studentFields = [
      { name: 'name', placeholder: 'Name', required: true },
      { name: 'email', placeholder: 'Email', type: 'email', required: true },
      { name: 'phone', placeholder: 'Phone', type: 'tel' },
      { name: 'enrollNumber', placeholder: 'Enroll Number' },
  ];

  const addNewStudent = (newStudentData) => {
    const newStudent = {
      ...newStudentData,
      id: Date.now(), 
      dateOfAdmission: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/,/g, ''),
      photoUrl: "https://i.ibb.co/L5Qy7S8/karthi.jpg"
    };
    setStudents([newStudent, ...students]); 
    setIsModalOpen(false);
  };
  
  // CRUD Delete funksiyasi
  const deleteStudent = (id) => {
      if (window.confirm("Rostdan ham bu talabani o'chirmoqchimisiz?")) {
          setStudents(students.filter(student => student.id !== id));
      }
  };

  if (loading) return <div className="loading-state">Students ro'yxati yuklanmoqda...</div>;

  return (
    <div className="page-layout">
      <Sidebar onLogout={onLogout} />
      
      <div className="main-content">
        <Navbar />

        <div className="list-container">
            <div className="list-header">
                <h1 className="list-title">Students List</h1>
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="add-new-button"
                >
                  ADD NEW STUDENT
                </button>
            </div>
            
            {/* Jadval Sarlavhalari */}
            <div className="list-table-header student-table-header">
                <span>Name</span>
                <span>Email</span>
                <span>Phone</span>
                <span>Enroll Number</span>
                <span>Date of admission</span>
                <span className="actions-header">Actions</span>
            </div>
            
            {/* Talabalar Ro'yxati */}
            <div className="list-table-body">
                {students.map((student) => (
                    <StudentRow 
                        key={student.id} 
                        student={student} 
                        onDelete={deleteStudent}
                        onEdit={() => alert("Edit funksiyasi hali yo'q.")}
                    />
                ))}
            </div>
        </div>

        {/* Modal Komponenti */}
        <Modal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onSave={addNewStudent} 
          fields={studentFields}
          title="ADD NEW STUDENT"
        />
      </div>
    </div>
  );
};

export default Students;