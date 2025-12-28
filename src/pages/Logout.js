import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Logout.css';

const Logout = () => {
  const { logout } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    // Show goodbye message for 3 seconds
    const timer = setTimeout(() => {
      logout();
      navigate('/');
    }, 3000);

    return () => clearTimeout(timer);
  }, [logout, navigate]);

  return (
    <div className="logout-screen">
      <div className="logout-content">
        <div className="logout-icon">💝</div>
        <h1 className="logout-text">Thank You for Your Time</h1>
        <p className="logout-subtitle">Your creativity makes the world brighter! ✨</p>
        <p className="logout-message">We can't wait to see you again soon...</p>
        <p className="logout-farewell">Take care and stay inspired! 🌟</p>
        <div className="logout-loader">
          <div className="loader-bar"></div>
        </div>
      </div>
    </div>
  );
};

export default Logout;
