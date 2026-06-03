import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './components/Toast';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import AlumniDirectory from './pages/AlumniDirectory';
import Events from './pages/Events';
import Jobs from './pages/Jobs';
import News from './pages/News';
import Forum from './pages/Forum';
import Profile from './pages/Profile';
import Mentorship from './pages/Mentorship';
import Donate from './pages/Donate';
import Admin from './pages/Admin';
import './index.css';

function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}><div className="spinner" /></div>;
  return user ? children : <Navigate to="/login" />;
}

function AppShell({ children }) {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar isOpen={sidebarOpen} />
      {sidebarOpen && <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 99 }} onClick={() => setSidebarOpen(false)} />}
      <div className="main-content">
        <div className="topbar">
          <button className="btn btn-ghost btn-sm" onClick={() => setSidebarOpen(!sidebarOpen)} style={{ display: 'none' }}>☰</button>
          <span style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, color: 'var(--navy)', fontSize: '1.1rem' }}>🎓 AlumniConnect</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-mid)' }}>Welcome, <strong>{user?.name?.split(' ')[0]}</strong></span>
            {user?.role === 'admin' && <span className="badge badge-gold">Admin</span>}
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/*" element={
              <PrivateRoute>
                <AppShell>
                  <Routes>
                    <Route path="/" element={<Navigate to="/dashboard" />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/alumni" element={<AlumniDirectory />} />
                    <Route path="/events" element={<Events />} />
                    <Route path="/jobs" element={<Jobs />} />
                    <Route path="/news" element={<News />} />
                    <Route path="/forum" element={<Forum />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/mentorship" element={<Mentorship />} />
                    <Route path="/donate" element={<Donate />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="*" element={<Navigate to="/dashboard" />} />
                  </Routes>
                </AppShell>
              </PrivateRoute>
            } />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
