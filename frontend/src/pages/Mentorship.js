import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useToast } from '../components/Toast';

export default function Mentorship() {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showApply, setShowApply] = useState(null);
  const [form, setForm] = useState({ goal: '', message: '' });
  const toast = useToast();

  useEffect(() => {
    axios.get('/api/alumni').then(r => {
      const experienced = r.data.filter(a => a.batch && parseInt(a.batch) <= 2018);
      setMentors(experienced);
    }).finally(() => setLoading(false));
  }, []);

  const apply = (e) => {
    e.preventDefault();
    toast(`Mentorship request sent to ${showApply.name}! 🎉`, 'success');
    setShowApply(null);
    setForm({ goal: '', message: '' });
  };

  if (loading) return <div className="page-content"><div className="loading-spinner"><div className="spinner" /></div></div>;

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Mentorship Program</h1>
        <p>Connect with experienced alumni mentors to guide your career journey</p>
      </div>

      <div className="card" style={{ background: 'linear-gradient(135deg, var(--navy), var(--navy-light))', color: 'white', marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ fontSize: '3rem' }}>🤝</div>
          <div style={{ flex: 1 }}>
            <h2 style={{ color: 'var(--gold)', marginBottom: 6 }}>Find Your Mentor</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', lineHeight: 1.6 }}>Our mentorship program connects junior alumni and students with experienced professionals who have walked the same path. Get personalized career guidance, industry insights, and networking opportunities.</p>
          </div>
          <div style={{ display: 'flex', gap: 24, flexShrink: 0 }}>
            <div style={{ textAlign: 'center' }}><p style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--gold)', fontFamily: 'Playfair Display, serif' }}>{mentors.length}</p><span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>Mentors</span></div>
            <div style={{ textAlign: 'center' }}><p style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--gold)', fontFamily: 'Playfair Display, serif' }}>3mo</p><span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>Duration</span></div>
          </div>
        </div>
      </div>

      <h3 style={{ fontSize: '1rem', color: 'var(--navy)', marginBottom: 20 }}>Available Mentors</h3>
      <div className="alumni-grid">
        {mentors.map(m => (
          <div key={m.id} className="alumni-card">
            <div className="alumni-avatar">{m.avatar}</div>
            <div className="alumni-name">{m.name}</div>
            <div className="alumni-role">{m.designation}{m.company ? ` · ${m.company}` : ''}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>📍 {m.location || 'N/A'}</div>
            {m.skills?.length > 0 && (
              <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {m.skills.slice(0, 3).map(s => <span key={s} className="skill-tag">{s}</span>)}
              </div>
            )}
            <div className="alumni-meta">
              {m.batch && <span className="badge badge-gold">Batch {m.batch}</span>}
              <span className="badge badge-green">Available</span>
            </div>
            <button className="btn btn-gold btn-sm" style={{ marginTop: 12, width: '100%' }} onClick={() => setShowApply(m)}>
              Request Mentorship
            </button>
          </div>
        ))}
      </div>

      {showApply && (
        <div className="modal-overlay" onClick={() => setShowApply(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Request Mentorship</h2>
              <button className="modal-close" onClick={() => setShowApply(null)}>✕</button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20, padding: 14, background: 'var(--cream)', borderRadius: 10 }}>
              <div className="user-avatar-sm" style={{ width: 48, height: 48, fontSize: '1rem' }}>{showApply.avatar}</div>
              <div>
                <p style={{ fontWeight: 700, color: 'var(--navy)' }}>{showApply.name}</p>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-mid)' }}>{showApply.designation} at {showApply.company}</p>
              </div>
            </div>
            <form onSubmit={apply}>
              <div className="form-group">
                <label className="form-label">Your Goal</label>
                <select className="form-input" value={form.goal} onChange={e => setForm(f => ({ ...f, goal: e.target.value }))} required>
                  <option value="">Select a goal</option>
                  <option>Career guidance & growth</option>
                  <option>Job search & interview prep</option>
                  <option>Technical skill development</option>
                  <option>Entrepreneurship advice</option>
                  <option>Work-life balance & soft skills</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Personal Message</label>
                <textarea className="form-input" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder={`Introduce yourself and explain why you'd like ${showApply.name} as your mentor...`} required />
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-gold" style={{ flex: 1 }}>Send Request</button>
                <button type="button" className="btn btn-ghost" onClick={() => setShowApply(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
