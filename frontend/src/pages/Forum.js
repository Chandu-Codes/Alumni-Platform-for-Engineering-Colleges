import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

export default function Forum() {
  const [posts, setPosts] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const { user } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ title: '', content: '', category: 'Career' });

  useEffect(() => { axios.get('/api/forum').then(r => setPosts(r.data)).finally(() => setLoading(false)); }, []);

  const like = async (id) => {
    try {
      const res = await axios.post(`/api/forum/${id}/like`);
      setPosts(ps => ps.map(p => p.id === id ? res.data : p));
    } catch { toast('Error', 'error'); }
  };

  const create = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/forum', form);
      setPosts(ps => [res.data, ...ps]);
      setShowCreate(false);
      toast('Post published!', 'success');
    } catch { toast('Error', 'error'); }
  };

  const tabs = ['All', 'Career', 'Industry', 'Batch', 'General'];
  const filtered = activeTab === 'All' ? posts : posts.filter(p => p.category === activeTab);
  const avatarText = (name) => name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  if (loading) return <div className="page-content"><div className="loading-spinner"><div className="spinner" /></div></div>;

  return (
    <div className="page-content">
      <div className="page-header page-header-row">
        <div><h1>Discussion Forum</h1><p>Connect, share, and learn from fellow alumni</p></div>
        <button className="btn btn-gold" onClick={() => setShowCreate(true)}>+ New Post</button>
      </div>

      <div className="tabs">
        {tabs.map(t => <button key={t} className={`tab-btn ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>{t}</button>)}
      </div>

      <div className="forum-list">
        {filtered.map(post => (
          <div key={post.id} className="forum-post">
            <div className="forum-author">
              <div className="user-avatar-sm" style={{ background: 'linear-gradient(135deg, var(--navy), var(--navy-light))', color: 'var(--gold)' }}>
                {avatarText(post.author)}
              </div>
              <div>
                <div className="forum-author-name">{post.author}</div>
                <div className="forum-author-date">{post.postedAt}</div>
              </div>
              <span className="badge badge-blue" style={{ marginLeft: 'auto' }}>{post.category}</span>
            </div>
            <div className="forum-title">{post.title}</div>
            <p className="forum-preview">{post.content.slice(0, 200)}{post.content.length > 200 ? '...' : ''}</p>
            <div className="forum-actions">
              <button className={`forum-action-btn ${post.likedBy?.includes(user?.id) ? 'liked' : ''}`} onClick={() => like(post.id)}>
                {post.likedBy?.includes(user?.id) ? '❤️' : '🤍'} {post.likes} Likes
              </button>
              <button className="forum-action-btn">💬 {post.comments} Comments</button>
              <button className="forum-action-btn">🔗 Share</button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="empty-state"><div className="empty-icon">💬</div><h3>No posts yet</h3><p>Be the first to start a discussion!</p></div>
        )}
      </div>

      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h2>New Discussion Post</h2><button className="modal-close" onClick={() => setShowCreate(false)}>✕</button></div>
            <form onSubmit={create}>
              <div className="form-group"><label className="form-label">Title</label><input className="form-input" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="What do you want to discuss?" required /></div>
              <div className="form-group"><label className="form-label">Category</label>
                <select className="form-input" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                  {['Career', 'Industry', 'Batch', 'General', 'Technical', 'Entrepreneurship'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group"><label className="form-label">Content</label><textarea className="form-input" style={{ minHeight: 140 }} value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} placeholder="Share your thoughts, insights, or questions..." required /></div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-gold" style={{ flex: 1 }}>Publish Post</button>
                <button type="button" className="btn btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
