import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

export default function Events() {
  const [events, setEvents] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ title: '', date: '', time: '', location: '', description: '', category: 'Networking', maxCapacity: 100 });

  useEffect(() => { axios.get('/api/events').then(r => setEvents(r.data)).finally(() => setLoading(false)); }, []);

  const register = async (id) => {
    try {
      const res = await axios.post(`/api/events/${id}/register`);
      setEvents(evts => evts.map(e => e.id === id ? res.data.event : e));
      toast('Successfully registered for event! 🎉', 'success');
    } catch (err) { toast(err.response?.data?.message || 'Error', 'error'); }
  };

  const unregister = async (id) => {
    try {
      const res = await axios.delete(`/api/events/${id}/register`);
      setEvents(evts => evts.map(e => e.id === id ? res.data.event : e));
      toast('Unregistered from event', 'info');
    } catch { toast('Error', 'error'); }
  };

  const createEvent = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/events', form);
      setEvents(evts => [res.data, ...evts]);
      setShowCreate(false);
      setForm({ title: '', date: '', time: '', location: '', description: '', category: 'Networking', maxCapacity: 100 });
      toast('Event created successfully!', 'success');
    } catch { toast('Error creating event', 'error'); }
  };

  if (loading) return <div className="page-content"><div className="loading-spinner"><div className="spinner" /></div></div>;

  return (
    <div className="page-content">
      <div className="page-header page-header-row">
        <div><h1>Events</h1><p>Register for upcoming alumni events and gatherings</p></div>
        <button className="btn btn-gold" onClick={() => setShowCreate(true)}>+ Create Event</button>
      </div>

      <div className="events-grid">
        {events.map(event => {
          const isRegistered = event.registeredUsers?.includes(user?.id);
          const pct = Math.round((event.registrations / event.maxCapacity) * 100);
          return (
            <div key={event.id} className="event-card">
              <div className={`event-banner ${event.image || 'meet'}`}>
                {event.category === 'Networking' ? '🤝' : event.category === 'Tech Talk' ? '💻' : event.category === 'Workshop' ? '🛠️' : '🚀'}
              </div>
              <div className="event-body">
                <span className="badge badge-gold" style={{ marginBottom: 8 }}>{event.category}</span>
                <div className="event-title">{event.title}</div>
                <div className="event-meta">📅 {event.date} · {event.time}</div>
                <div className="event-meta">📍 {event.location}</div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginTop: 8, lineHeight: 1.5 }}>{event.description}</p>
                <div style={{ marginTop: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-light)', marginBottom: 4 }}>
                    <span>{event.registrations} registered</span>
                    <span>{event.maxCapacity} capacity</span>
                  </div>
                  <div className="progress-bar"><div className="progress-fill" style={{ width: `${Math.min(pct, 100)}%` }} /></div>
                </div>
              </div>
              <div className="event-footer">
                <span style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>by {event.organizer}</span>
                {isRegistered ? (
                  <button className="btn btn-danger btn-sm" onClick={() => unregister(event.id)}>Unregister</button>
                ) : (
                  <button className="btn btn-gold btn-sm" onClick={() => register(event.id)} disabled={event.registrations >= event.maxCapacity}>
                    {event.registrations >= event.maxCapacity ? 'Full' : 'Register'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create New Event</h2>
              <button className="modal-close" onClick={() => setShowCreate(false)}>✕</button>
            </div>
            <form onSubmit={createEvent}>
              <div className="form-group"><label className="form-label">Event Title</label><input className="form-input" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required /></div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Date</label><input type="date" className="form-input" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} required /></div>
                <div className="form-group"><label className="form-label">Time</label><input className="form-input" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} placeholder="10:00 AM" required /></div>
              </div>
              <div className="form-group"><label className="form-label">Location</label><input className="form-input" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} required /></div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Category</label>
                  <select className="form-input" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                    {['Networking', 'Tech Talk', 'Workshop', 'Startup', 'Sports', 'Cultural'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Max Capacity</label><input type="number" className="form-input" value={form.maxCapacity} onChange={e => setForm(f => ({ ...f, maxCapacity: Number(e.target.value) }))} /></div>
              </div>
              <div className="form-group"><label className="form-label">Description</label><textarea className="form-input" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} required /></div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-gold" style={{ flex: 1 }}>Create Event</button>
                <button type="button" className="btn btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
