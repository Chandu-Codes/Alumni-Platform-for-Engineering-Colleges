import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

const BRANCHES = ['Computer Science', 'Information Technology', 'Electronics & Communication', 'Electrical Engineering', 'Mechanical Engineering', 'Civil Engineering', 'Chemical Engineering'];
const BATCHES = Array.from({ length: 30 }, (_, i) => String(2024 - i));

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', bio: user?.bio || '', company: user?.company || '', designation: user?.designation || '', location: user?.location || '', phone: user?.phone || '', linkedin: user?.linkedin || '', skills: user?.skills?.join(', ') || '', batch: user?.batch || '', branch: user?.branch || '' });
  const [saving, setSaving] = useState(false);

  const set = f => e => setForm(prev => ({ ...prev, [f]: e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({ ...form, skills: form.skills.split(',').map(s => s.trim()).filter(Boolean) });
      setEditing(false);
      toast('Profile updated!', 'success');
    } catch { toast('Error saving profile', 'error'); }
    finally { setSaving(false); }
  };

  return (
    <div className="page-content">
      <div className="page-header"><h1>My Profile</h1><p>Manage your alumni profile and preferences</p></div>

      <div className="profile-hero">
        <div className="profile-avatar-lg">{user?.avatar || user?.name?.[0]}</div>
        <div className="profile-hero-info">
          <h2>{user?.name}</h2>
          <p>{user?.designation}{user?.company ? ` at ${user.company}` : ''}</p>
          <p>{user?.location}</p>
          <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
            {user?.batch && <span className="badge badge-gold">Batch {user.batch}</span>}
            {user?.branch && <span className="badge badge-navy">{user.branch}</span>}
            <span className="profile-hero-badge">✓ Verified Alumni</span>
          </div>
        </div>
        <button className="btn btn-gold" style={{ marginLeft: 'auto' }} onClick={() => setEditing(!editing)}>
          {editing ? 'Cancel' : '✏️ Edit Profile'}
        </button>
      </div>

      {editing ? (
        <div className="card">
          <h3 style={{ marginBottom: 20, color: 'var(--navy)' }}>Edit Profile Information</h3>
          <form onSubmit={save}>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" value={form.name} onChange={set('name')} required /></div>
              <div className="form-group"><label className="form-label">Phone</label><input className="form-input" value={form.phone} onChange={set('phone')} /></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Batch Year</label>
                <select className="form-input" value={form.batch} onChange={set('batch')}>
                  <option value="">Select</option>
                  {BATCHES.map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div className="form-group"><label className="form-label">Branch</label>
                <select className="form-input" value={form.branch} onChange={set('branch')}>
                  <option value="">Select</option>
                  {BRANCHES.map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Company</label><input className="form-input" value={form.company} onChange={set('company')} /></div>
              <div className="form-group"><label className="form-label">Designation</label><input className="form-input" value={form.designation} onChange={set('designation')} /></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label className="form-label">Location</label><input className="form-input" value={form.location} onChange={set('location')} /></div>
              <div className="form-group"><label className="form-label">LinkedIn URL</label><input className="form-input" value={form.linkedin} onChange={set('linkedin')} placeholder="https://linkedin.com/in/..." /></div>
            </div>
            <div className="form-group"><label className="form-label">Bio</label><textarea className="form-input" value={form.bio} onChange={set('bio')} placeholder="Tell the community about yourself..." /></div>
            <div className="form-group"><label className="form-label">Skills (comma separated)</label><input className="form-input" value={form.skills} onChange={set('skills')} placeholder="React, Node.js, Python..." /></div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="submit" className="btn btn-gold" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
              <button type="button" className="btn btn-ghost" onClick={() => setEditing(false)}>Cancel</button>
            </div>
          </form>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="card">
            <h3 style={{ fontSize: '0.9rem', color: 'var(--navy)', marginBottom: 16 }}>Contact Information</h3>
            <div className="contact-item"><div className="icon">📧</div><span>{user?.email}</span></div>
            <div className="contact-item"><div className="icon">📞</div><span>{user?.phone || 'Not provided'}</span></div>
            <div className="contact-item"><div className="icon">📍</div><span>{user?.location || 'Not provided'}</span></div>
            {user?.linkedin && <div className="contact-item"><div className="icon">🔗</div><a href={user.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--info)', fontSize: '0.88rem' }}>LinkedIn</a></div>}
          </div>
          <div className="card">
            <h3 style={{ fontSize: '0.9rem', color: 'var(--navy)', marginBottom: 16 }}>Academic Details</h3>
            <div className="contact-item"><div className="icon">🎓</div><span>{user?.branch || 'N/A'}</span></div>
            <div className="contact-item"><div className="icon">📅</div><span>Batch of {user?.batch || 'N/A'}</span></div>
            <div className="contact-item"><div className="icon">🏢</div><span>{user?.company || 'N/A'}</span></div>
            <div className="contact-item"><div className="icon">💼</div><span>{user?.designation || 'N/A'}</span></div>
          </div>
          {user?.bio && (
            <div className="card">
              <h3 style={{ fontSize: '0.9rem', color: 'var(--navy)', marginBottom: 12 }}>About</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-mid)', lineHeight: 1.6 }}>{user.bio}</p>
            </div>
          )}
          {user?.skills?.length > 0 && (
            <div className="card">
              <h3 style={{ fontSize: '0.9rem', color: 'var(--navy)', marginBottom: 12 }}>Skills</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {user.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
