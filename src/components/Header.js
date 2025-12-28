import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Search, Menu, LogOut, Moon, Sun, CheckCircle, AlertCircle, DollarSign, Users, FileText, Calendar, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import './Header.css';

const Header = () => {
  const { currentUser } = useApp();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [viewAllMode, setViewAllMode] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'success',
      icon: CheckCircle,
      title: 'Project Completed',
      message: 'Website Redesign project has been marked as completed',
      time: '5 minutes ago',
      read: false
    },
    {
      id: 2,
      type: 'info',
      icon: FileText,
      title: 'New Task Assigned',
      message: 'You have been assigned to "Brand Identity Design"',
      time: '1 hour ago',
      read: false
    },
    {
      id: 3,
      type: 'warning',
      icon: Clock,
      title: 'Deadline Approaching',
      message: 'Social Media Campaign is due in 2 days',
      time: '3 hours ago',
      read: false
    },
    {
      id: 4,
      type: 'success',
      icon: DollarSign,
      title: 'Payment Received',
      message: 'Payment of $12,000 received from Acme Corp',
      time: '5 hours ago',
      read: true
    },
    {
      id: 5,
      type: 'info',
      icon: Users,
      title: 'Team Member Added',
      message: 'Sarah Johnson joined your team',
      time: '1 day ago',
      read: true
    },
    {
      id: 6,
      type: 'warning',
      icon: AlertCircle,
      title: 'Budget Alert',
      message: 'Mobile App Development has exceeded 80% of budget',
      time: '1 day ago',
      read: true
    },
    {
      id: 7,
      type: 'info',
      icon: Calendar,
      title: 'Meeting Scheduled',
      message: 'Client review meeting scheduled for tomorrow at 2 PM',
      time: '2 days ago',
      read: true
    },
    {
      id: 8,
      type: 'success',
      icon: CheckCircle,
      title: 'Task Approved',
      message: 'Your submitted design mockups have been approved',
      time: '2 days ago',
      read: true
    }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    navigate('/logout');
  };

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    // Mark all notifications as read when opening dropdown
    if (!showNotifications) {
      setNotifications(prevNotifications => 
        prevNotifications.map(notif => ({ ...notif, read: true }))
      );
    }
  };

  const toggleNotificationRead = (id) => {
    setNotifications(prevNotifications =>
      prevNotifications.map(notif =>
        notif.id === id ? { ...notif, read: !notif.read } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prevNotifications =>
      prevNotifications.map(notif => ({ ...notif, read: true }))
    );
  };

  const markAllAsUnread = () => {
    setNotifications(prevNotifications =>
      prevNotifications.map(notif => ({ ...notif, read: false }))
    );
  };

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn">
          <Menu size={24} />
        </button>
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search projects, assets, team..." 
            className="search-input"
          />
        </div>
      </div>
      <div className="header-right">
        <button 
          className="theme-toggle-btn" 
          onClick={toggleTheme}
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <div className="notification-container">
          <button 
            className="notification-btn" 
            onClick={handleNotificationClick}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>
          
          {showNotifications && (
            <>
              <div 
                className="notification-overlay" 
                onClick={() => setShowNotifications(false)}
              />
              <div className={`notification-dropdown ${viewAllMode ? 'expanded' : ''}`}>
                <div className="notification-header">
                  <h3>Notifications</h3>
                  <div className="notification-header-actions">
                    <span className="notification-count">{unreadCount} new</span>
                    <div className="notification-mark-buttons">
                      <button 
                        className="mark-btn" 
                        onClick={(e) => {
                          e.stopPropagation();
                          markAllAsRead();
                        }}
                        title="Mark all as read"
                      >
                        Mark all read
                      </button>
                      <button 
                        className="mark-btn" 
                        onClick={(e) => {
                          e.stopPropagation();
                          markAllAsUnread();
                        }}
                        title="Mark all as unread"
                      >
                        Mark all unread
                      </button>
                    </div>
                  </div>
                </div>
                <div className="notification-list">
                  {(viewAllMode ? notifications : notifications.slice(0, 3)).map((notification) => (
                    <div 
                      key={notification.id} 
                      className={`notification-item ${notification.type} ${notification.read ? 'read' : 'unread'}`}
                      onClick={() => toggleNotificationRead(notification.id)}
                    >
                      <div className="notification-icon">
                        <notification.icon size={18} />
                      </div>
                      <div className="notification-content">
                        <div className="notification-title">{notification.title}</div>
                        <div className="notification-message">{notification.message}</div>
                        <div className="notification-time">{notification.time}</div>
                      </div>
                      {!notification.read && <div className="unread-dot" />}
                    </div>
                  ))}
                </div>
                <div className="notification-footer">
                  <button 
                    className="view-all-btn" 
                    onClick={(e) => {
                      e.stopPropagation();
                      setViewAllMode(!viewAllMode);
                    }}
                  >
                    {viewAllMode ? 'Show Less' : `View All Notifications (${notifications.length})`}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
        <div className="user-profile">
          <div className="user-avatar">
            {currentUser.avatarImage ? (
              <img src={currentUser.avatarImage} alt={currentUser.name} className="avatar-image" />
            ) : (
              currentUser.avatar
            )}
          </div>
          <div className="user-info">
            <div className="user-name">{currentUser.name}</div>
            <div className="user-role">{currentUser.role}</div>
          </div>
        </div>
        <button className="logout-btn" onClick={handleLogout} title="Logout">
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
