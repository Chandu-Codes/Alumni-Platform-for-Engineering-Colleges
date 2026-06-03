import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useToast } from '../components/Toast';

export default function News() {
  const [news, setNews] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  const [form, setForm] = useState({ title: '', content: '', category: 'Achievement', image: 'college' });

  useEffect(() => { axios.get('/api/news').then(r => setNews(r.data)).finally(() => setLoading(false)); }, []);

  const create = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/news', form);
      setNews(n => [res.data, ...n]);
      setShowCreate(false);
      toast('News published!', 'success');
    } catch { toast('Error', 'error'); }
  };

  const bannerIcon = (cat) => ({ Achievement: '🏆', 'College News': '🏛️', Startup: '🚀', Program: '📋' }[cat] || '📰');

  if (loading) return <div className="page-content"><div className="loading-spinner"><div className="spinner" /></div></div>;

  return (
    <div className="page-content">
      <div className="page-header page-header-row">
        <div><h1>News & Updates</h1><p>Stay updated with alumni achievements and college news</p></div>
        <button className="btn btn-gold" onClick={() => setShowCreate(true)}>+ Post News</button>
      </div>

      <div className="news-grid">
        {news.map(n => (
          <div key={n.id} className="news-card" onClick={() => setSelected(n)}>
            <div className={`news-banner ${n.image || 'college'}`}>{bannerIcon(n.category)}</div>
            <div className="news-body">
              <span className="badge badge-blue" style={{ marginBottom: 8 }}>{n.category}</span>
              <div className="news-title">{n.title}</div>
              <p className="news-excerpt">{n.content.slice(0, 120)}...</p>
            </div>
            <div className="news-footer">
              <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>By {n.author}</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{n.publishedAt}</span>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" style={{ maxWidth: 600 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h2>{selected.category}</h2><button className="modal-close" onClick={() => setSelected(null)}>✕</button></div>
            <div className={`news-banner ${selected.image}`} style={{ height: 120, marginBottom: 20, borderRadius: 8 }}>{bannerIcon(selected.category)}</div>
            <h2 style={{ fontSize: '1.3rem', color: 'var(--navy)', marginBottom: 12, lineHeight: 1.4 }}>{selected.title}</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginBottom: 16 }}>By {selected.author} · {selected.publishedAt}</p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-mid)', lineHeight: 1.7 }}>{selected.content}</p>
          </div>
        </div>
      )}

      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h2>Post News</h2><button className="modal-close" onClick={() => setShowCreate(false)}>✕</button></div>
            <form onSubmit={create}>
              <div className="form-group"><label className="form-label">Title</label><input className="form-input" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required /></div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Category</label>
                  <select className="form-input" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                    {['Achievement', 'College News', 'Startup', 'Program', 'Event Recap'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Banner Style</label>
                  <select className="form-input" value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))}>
                    {['achievement', 'college', 'startup', 'mentorship'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-group"><label className="form-label">Content</label><textarea className="form-input" style={{ minHeight: 160 }} value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} required /></div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-gold" style={{ flex: 1 }}>Publish</button>
                <button type="button" className="btn btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
