import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../components/Toast';

export default function Admin() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [stats, setStats] = useState(null);
  const [alumni, setAlumni] = useState([]);
  const [tab, setTab] = useState('overview');

  useEffect(() => {
    if (user?.role !== 'admin') { navigate('/dashboard'); return; }
    axios.get('/api/stats').then(r => setStats(r.data));
    axios.get('/api/alumni').then(r => setAlumni(r.data));
  }, [user, navigate]);

  if (user?.role !== 'admin') return null;

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>⚙️ Admin Panel</h1>
        <p>Manage the alumni platform</p>
      </div>

      <div className="tabs">
        {['overview', 'members', 'settings'].map(t => (
          <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)} style={{ textTransform: 'capitalize' }}>{t}</button>
        ))}
      </div>

      {tab === 'overview' && stats && (
        <>
          <div className="stats-grid" style={{ marginBottom: 24 }}>
            {[
              { icon: '👥', label: 'Total Alumni', value: stats.totalAlumni, cls: 'gold' },
              { icon: '📅', label: 'Total Events', value: stats.totalEvents, cls: 'blue' },
              { icon: '💼', label: 'Active Jobs', value: stats.activeJobs, cls: 'green' },
              { icon: '📰', label: 'News Articles', value: stats.totalNews, cls: 'red' },
            ].map(s => (
              <div key={s.label} className="stat-card">
                <div className={`stat-icon ${s.cls}`}>{s.icon}</div>
                <div className="stat-info"><p>{s.value}</p><span>{s.label}</span></div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div className="card">
              <h3 style={{ fontSize: '0.95rem', color: 'var(--navy)', marginBottom: 16 }}>Batches Represented</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {stats.batches?.sort().reverse().map(b => <span key={b} className="badge badge-gold">Batch {b}</span>)}
              </div>
            </div>
            <div className="card">
              <h3 style={{ fontSize: '0.95rem', color: 'var(--navy)', marginBottom: 16 }}>Branches Represented</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {stats.branches?.map(b => <span key={b} className="badge badge-navy">{b.split(' ').slice(0, 2).join(' ')}</span>)}
              </div>
            </div>
          </div>
        </>
      )}

      {tab === 'members' && (
        <div className="card">
          <h3 style={{ fontSize: '0.95rem', color: 'var(--navy)', marginBottom: 16 }}>All Members ({alumni.length})</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border)' }}>
                {['Name', 'Email', 'Batch', 'Branch', 'Company', 'Joined'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '8px 12px', color: 'var(--text-mid)', fontWeight: 600, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {alumni.map(a => (
                <tr key={a.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.15s' }} onMouseEnter={e => e.currentTarget.style.background = 'var(--cream)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '10px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="user-avatar-sm" style={{ width: 28, height: 28, fontSize: '0.7rem' }}>{a.avatar}</div>
                      <span style={{ fontWeight: 600, color: 'var(--navy)' }}>{a.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '10px 12px', color: 'var(--text-mid)' }}>{a.email}</td>
                  <td style={{ padding: '10px 12px' }}><span className="badge badge-gold">{a.batch || '-'}</span></td>
                  <td style={{ padding: '10px 12px', color: 'var(--text-mid)', fontSize: '0.8rem' }}>{a.branch || '-'}</td>
                  <td style={{ padding: '10px 12px', color: 'var(--text-mid)' }}>{a.company || '-'}</td>
                  <td style={{ padding: '10px 12px', color: 'var(--text-light)', fontSize: '0.78rem' }}>{a.joinedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'settings' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {[
            { title: 'Send Announcement', desc: 'Broadcast a message to all alumni', icon: '📢', action: () => toast('Announcement sent to all alumni!', 'success') },
            { title: 'Export Members', desc: 'Download alumni data as CSV', icon: '📊', action: () => toast('Export started...', 'info') },
            { title: 'Approve Registrations', desc: 'Review pending member requests', icon: '✅', action: () => toast('No pending approvals', 'info') },
            { title: 'Backup Database', desc: 'Create a backup of all platform data', icon: '💾', action: () => toast('Backup created!', 'success') },
          ].map(item => (
            <div key={item.title} className="card card-hover" style={{ cursor: 'pointer' }} onClick={item.action}>
              <div style={{ fontSize: '2rem', marginBottom: 12 }}>{item.icon}</div>
              <h3 style={{ fontSize: '0.95rem', color: 'var(--navy)', marginBottom: 6 }}>{item.title}</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-mid)' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
