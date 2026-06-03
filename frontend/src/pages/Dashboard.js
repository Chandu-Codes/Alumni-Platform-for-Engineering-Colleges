import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [news, setNews] = useState([]);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios.get('/api/stats').then(r => setStats(r.data));
    axios.get('/api/events').then(r => setEvents(r.data.slice(0, 3)));
    axios.get('/api/news').then(r => setNews(r.data.slice(0, 3)));
    axios.get('/api/jobs').then(r => setJobs(r.data.slice(0, 3)));
  }, []);

  const statCards = stats ? [
    { icon: '👥', label: 'Total Alumni', value: stats.totalAlumni, cls: 'gold' },
    { icon: '📅', label: 'Upcoming Events', value: stats.upcomingEvents, cls: 'blue' },
    { icon: '💼', label: 'Active Jobs', value: stats.activeJobs, cls: 'green' },
    { icon: '📰', label: 'News Articles', value: stats.totalNews, cls: 'red' },
  ] : [];

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
        <p>Here's what's happening in your alumni network today</p>
      </div>

      {/* Quick Profile Card */}
      <div className="profile-hero" style={{ marginBottom: 28 }}>
        <div className="profile-avatar-lg">{user?.avatar || user?.name?.[0]}</div>
        <div className="profile-hero-info">
          <h2>{user?.name}</h2>
          <p>{user?.designation}{user?.company ? ` at ${user.company}` : ''}</p>
          <p style={{ marginTop: 4 }}>{user?.location}</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
            {user?.batch && <span className="badge badge-gold">Batch {user.batch}</span>}
            {user?.branch && <span className="badge badge-navy">{user.branch}</span>}
          </div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button className="btn btn-gold btn-sm" onClick={() => navigate('/profile')}>Edit Profile</button>
          <button className="btn btn-outline-gold btn-sm" onClick={() => navigate('/alumni')}>View Network</button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {statCards.map(s => (
          <div key={s.label} className="stat-card">
            <div className={`stat-icon ${s.cls}`}>{s.icon}</div>
            <div className="stat-info">
              <p>{s.value}</p>
              <span>{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Upcoming Events */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--navy)' }}>📅 Upcoming Events</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/events')}>View all →</button>
          </div>
          {events.map(e => (
            <div key={e.id} style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }} className="card-hover" onClick={() => navigate('/events')}>
              <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--navy)' }}>{e.title}</p>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: 3 }}>📍 {e.location} · {e.date}</p>
              <div style={{ marginTop: 6 }}><span className="badge badge-gold">{e.category}</span></div>
            </div>
          ))}
          <button className="btn btn-outline btn-sm" style={{ marginTop: 14, width: '100%' }} onClick={() => navigate('/events')}>
            Browse All Events
          </button>
        </div>

        {/* Latest Jobs */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--navy)' }}>💼 Latest Opportunities</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/jobs')}>View all →</button>
          </div>
          {jobs.map(j => (
            <div key={j.id} style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }} onClick={() => navigate('/jobs')} style={{ cursor: 'pointer', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--navy)' }}>{j.title}</p>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-mid)', marginTop: 3 }}>{j.company} · {j.location}</p>
              <p style={{ fontSize: '0.78rem', color: 'var(--success)', fontWeight: 600, marginTop: 3 }}>{j.salary}</p>
            </div>
          ))}
          <button className="btn btn-outline btn-sm" style={{ marginTop: 14, width: '100%' }} onClick={() => navigate('/jobs')}>
            View All Jobs
          </button>
        </div>

        {/* Recent News */}
        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: '1rem', color: 'var(--navy)' }}>📰 Latest News</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/news')}>View all →</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 16 }}>
            {news.map(n => (
              <div key={n.id} style={{ padding: 14, background: 'var(--cream)', borderRadius: 8, cursor: 'pointer' }} onClick={() => navigate('/news')}>
                <span className="badge badge-blue" style={{ marginBottom: 8 }}>{n.category}</span>
                <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--navy)', lineHeight: 1.4 }}>{n.title}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: 6 }}>{n.publishedAt}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card" style={{ marginTop: 24 }}>
        <h3 style={{ fontSize: '1rem', color: 'var(--navy)', marginBottom: 16 }}>⚡ Quick Actions</h3>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button className="btn btn-gold" onClick={() => navigate('/events')}>Register for Event</button>
          <button className="btn btn-primary" onClick={() => navigate('/jobs')}>Post a Job</button>
          <button className="btn btn-outline" onClick={() => navigate('/forum')}>Start Discussion</button>
          <button className="btn btn-outline" onClick={() => navigate('/mentorship')}>Find a Mentor</button>
          <button className="btn btn-outline-gold" onClick={() => navigate('/donate')}>Make a Donation</button>
        </div>
      </div>
    </div>
  );
}
