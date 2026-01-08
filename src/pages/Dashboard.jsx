import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../Components/Sidebar';
import Navbar from '../Components/Navbar';
import Card from '../Components/Card';
import data from '../api/dashboardData.json';
import './Dashboard.css';

const Dashboard = ({ onLogout }) => {
  const [counts, setCounts] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      if (data.status === "success") {
        setCounts(data.data);
      }
      setLoading(false);
    }, 1000); 
  }, []);

  const handleLogout = () => {
      onLogout();
      navigate('/login');
  };

  if (loading) return <div className="loading-state">Ma'lumotlar yuklanmoqda...</div>;
  if (!counts) return <div className="error-state">Ma'lumotlarni yuklashda xatolik.</div>;
    
  const cardsData = [
    { title: "Students", count: counts.studentsCount, icon: "🎓", bgColor: "#e6f0ff", iconColor: "#4a90e2" },
    { title: "Course", count: counts.courseCount, icon: "📘", bgColor: "#fef0ff", iconColor: "#9013fe" },
    { title: "Payments", count: `INR ${counts.totalPayments}`, icon: "💲", bgColor: "#fff0e6", iconColor: "#f5a623" },
    { title: "Users", count: counts.usersCount, icon: "👤", bgColor: "#ffebeb", iconColor: "#d0021b" } 
  ];
  
  return (
    <div className="page-layout">
      <Sidebar userInfo={counts.userInfo} onLogout={handleLogout} />
      
      <div className="main-content">
        <Navbar />
        
        <div className="dashboard-cards-grid">
          {cardsData.map((item) => (
            <Card 
              key={item.title} 
              title={item.title} 
              count={item.count} 
              icon={item.icon} 
              bgColor={item.bgColor}
              iconColor={item.iconColor}
            />
          ))}
        </div>
        
       
        <div className="dashboard-section">
            <h2>Latest Enrollments</h2>
            
        </div>
      </div>
    </div>
  );
};

export default Dashboard;