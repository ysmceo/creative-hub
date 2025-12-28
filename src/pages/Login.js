import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { LogIn, Lock, User, Eye, EyeOff } from 'lucide-react';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [showWelcome, setShowWelcome] = useState(false);
  const { login } = useApp();
  const navigate = useNavigate();

  const handleQuickAdminAccess = () => {
    setShowWelcome(true);
    
    // Show welcome message for 3 seconds
    setTimeout(() => {
      login();
      navigate('/dashboard');
    }, 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Simple authentication check
    if (email === 'ysm@creativehub.com' && password === 'admin123') {
      setShowWelcome(true);
      
      // Show welcome message for 3 seconds
      setTimeout(() => {
        login();
        navigate('/dashboard');
      }, 3000);
    } else {
      setError('Invalid email or password');
    }
  };

  if (showWelcome) {
    return (
      <div className="welcome-screen">
        <div className="welcome-content">
          <div className="welcome-icon">🎉</div>
          <h1 className="welcome-text">Welcome Back!</h1>
          <p className="welcome-subtitle">We're so glad to see you again! 💖</p>
          <p className="welcome-message">Your creative journey continues here...</p>
          <div className="welcome-loader">
            <div className="welcome-loader-bar"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login-container">
      <div className="login-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <div className="login-card">
        <div className="login-header">
          <div className="logo-container">
            <div className="logo-circle">
              <LogIn size={32} />
            </div>
          </div>
          <h1 className="login-title">CreativeHub</h1>
          <p className="login-subtitle">YSM Admin Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <User className="input-icon" size={20} />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ysm@creativehub.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <Lock className="input-icon" size={20} />
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="error-message">
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="login-button">
            <LogIn size={20} />
            Sign In
          </button>

          <div className="divider">
            <span>OR</span>
          </div>

          <button 
            type="button" 
            className="quick-access-button"
            onClick={handleQuickAdminAccess}
          >
            <User size={20} />
            Quick Admin Access
          </button>
        </form>

        <div className="login-footer">
          <p className="demo-credentials">
            <strong>Demo Credentials:</strong><br />
            Email: ysm@creativehub.com<br />
            Password: admin123
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
