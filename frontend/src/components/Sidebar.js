import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { section: 'Main', items: [
    { icon: '🏠', label: 'Dashboard', path: '/dashboard' },
    { icon: '👥', label: 'Alumni Directory', path: '/alumni' },
    { icon: '📅', label: 'Events', path: '/events' },
  ]},
  { section: 'Opportunities', items: [
    { icon: '💼', label: 'Job Board', path: '/jobs' },
    { icon: '🤝', label: 'Mentorship', path: '/mentorship' },
  ]},
  { section: 'Community', items: [
    { icon: '📰', label: 'News & Updates', path: '/news' },
    { icon: '💬', label: 'Discussion Forum', path: '/forum' },
    { icon: '❤️', label: 'Donate', path: '/donate' },
  ]},
  { section: 'Account', items: [
    { icon: '👤', label: 'My Profile', path: '/profile' },
  ]}
];

const adminItems = [{ icon: '⚙️', label: 'Admin Panel', path: '/admin' }];

export default function Sidebar({ isOpen }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleNav = (path) => navigate(path);
  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-logo">
        <h2>🎓 AlumniConnect</h2>
        <p>Engineering College Alumni</p>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(section => (
          <div key={section.section} className="nav-section">
            <p className="nav-section-title">{section.section}</p>
            {section.items.map(item => (
              <button
                key={item.path}
                className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => handleNav(item.path)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        ))}

        {user?.role === 'admin' && (
          <div className="nav-section">
            <p className="nav-section-title">Admin</p>
            {adminItems.map(item => (
              <button
                key={item.path}
                className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => handleNav(item.path)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user" onClick={() => navigate('/profile')}>
          <div className="user-avatar-sm">{user?.avatar || user?.name?.[0] || 'U'}</div>
          <div className="sidebar-user-info">
            <p>{user?.name}</p>
            <span>{user?.batch ? `Batch of ${user.batch}` : user?.role}</span>
          </div>
        </div>
        <button className="nav-item" style={{ marginTop: 4 }} onClick={handleLogout}>
          <span className="nav-icon">🚪</span>
          Logout
        </button>
      </div>
    </div>
  );
}
