import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css'; // CSS import

const Login = ({ setIsLoggedIn }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

   
    if (email === 'admin@gmail.com' && password === 'Admin321') {
      setIsLoggedIn(true); 
      navigate('/dashboard'); 
    } else {
      alert('Email yoki parol noto‘g‘ri!');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="logo-title">
          <span className="logo-line"></span> 
          CRUD OPERATIONS
        </h1>
        <h2 className="signin-title">SIGN IN</h2>
        <p className="login-subtitle">Enter your credentials to access your account</p>

        <form onSubmit={handleLogin} className="login-form">
          <label className="input-label">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="login-input"
          />

          <label className="input-label">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="login-input"
          />

          <button type="submit" className="signin-button">SIGN IN</button>
        </form>
        <p className="forgot-password">
          Forgot your password? <a href="#">Reset Password</a>
        </p>
      </div>
    </div>
  );
};

export default Login;