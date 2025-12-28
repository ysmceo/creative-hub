import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  Image, 
  CheckCircle, 
  Users, 
  UserCircle, 
  FileText, 
  BarChart3,
  Settings
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const menuItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/dashboard/projects', icon: FolderKanban, label: 'Projects' },
    { path: '/dashboard/assets', icon: Image, label: 'Assets' },
    { path: '/dashboard/reviews', icon: CheckCircle, label: 'Reviews' },
    { path: '/dashboard/team', icon: Users, label: 'Team' },
    { path: '/dashboard/clients', icon: UserCircle, label: 'Clients' },
    { path: '/dashboard/billing', icon: FileText, label: 'Billing' },
    { path: '/dashboard/reports', icon: BarChart3, label: 'Reports' },
    { path: '/dashboard/settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="logo">CreativeHub</h1>
        <p className="tagline">Creative Collaboration</p>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `nav-item ${isActive ? 'active' : ''}`
            }
          >
            <item.icon className="nav-icon" size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
