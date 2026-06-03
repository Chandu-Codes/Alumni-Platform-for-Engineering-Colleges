import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useToast } from '../components/Toast';

const BRANCHES = ['', 'Computer Science', 'Information Technology', 'Electronics & Communication', 'Electrical Engineering', 'Mechanical Engineering', 'Civil Engineering'];
const BATCHES = ['', ...Array.from({ length: 15 }, (_, i) => String(2024 - i))];

export default function AlumniDirectory() {
  const [alumni, setAlumni] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [batch, setBatch] = useState('');
  const [branch, setBranch] = useState('');
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    axios.get('/api/alumni').then(r => { setAlumni(r.data); setFiltered(r.data); }).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = alumni;
    if (search) result = result.filter(a => a.name.toLowerCase().includes(search.toLowerCase()) || a.company?.toLowerCase().includes(search.toLowerCase()) || a.designation?.toLowerCase().includes(search.toLowerCase()));
    if (batch) result = result.filter(a => a.batch === batch);
    if (branch) result = result.filter(a => a.branch === branch);
    setFiltered(result);
  }, [search, batch, branch, alumni]);

  const handleConnect = (a) => { toast(`Connection request sent to ${a.name}!`, 'success'); };

  if (loading) return <div className="page-content"><div className="loading-spinner"><div className="spinner" /></div></div>;

  return (
    <div className="page-content">
      <div className="page-header page-header-row">
        <div>
          <h1>Alumni Directory</h1>
          <p>{filtered.length} alumni found</p>
        </div>
      </div>

      <div className="filter-bar">
        <div className="search-bar" style={{ maxWidth: 320 }}>
          <span>🔍</span>
          <input placeholder="Search by name, company, role..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="form-input" style={{ width: 160 }} value={batch} onChange={e => setBatch(e.target.value)}>
          <option value="">All Batches</option>
          {BATCHES.filter(Boolean).map(b => <option key={b}>Batch {b}</option>)}
        </select>
        <select className="form-input" style={{ width: 200 }} value={branch} onChange={e => setBranch(e.target.value)}>
          {BRANCHES.map(b => <option key={b} value={b}>{b || 'All Branches'}</option>)}
        </select>
        {(search || batch || branch) && (
          <button className="btn btn-ghost btn-sm" onClick={() => { setSearch(''); setBatch(''); setBranch(''); }}>✕ Clear</button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No alumni found</h3>
          <p>Try adjusting your search filters</p>
        </div>
      ) : (
        <div className="alumni-grid">
          {filtered.map(a => (
            <div key={a.id} className="alumni-card" onClick={() => setSelected(a)}>
              <div className="alumni-avatar">{a.avatar || a.name[0]}</div>
              <div className="alumni-name">{a.name}</div>
              <div className="alumni-role">{a.designation}{a.company ? ` · ${a.company}` : ''}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>📍 {a.location || 'N/A'}</div>
              <div className="alumni-meta">
                {a.batch && <span className="badge badge-gold">Batch {a.batch}</span>}
                {a.branch && <span className="badge badge-navy" style={{ fontSize: '0.68rem' }}>{a.branch.split(' ')[0]}</span>}
              </div>
              <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={e => { e.stopPropagation(); handleConnect(a); }}>Connect</button>
                <button className="btn btn-ghost btn-sm" onClick={e => { e.stopPropagation(); setSelected(a); }}>View →</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Profile Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 560 }}>
            <div className="modal-header">
              <h2>Alumni Profile</h2>
              <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20 }}>
              <div className="profile-avatar-lg" style={{ width: 72, height: 72, fontSize: '1.4rem' }}>{selected.avatar}</div>
              <div>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--navy)' }}>{selected.name}</h3>
                <p style={{ color: 'var(--text-mid)', fontSize: '0.9rem' }}>{selected.designation} {selected.company ? `at ${selected.company}` : ''}</p>
                <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                  {selected.batch && <span className="badge badge-gold">Batch {selected.batch}</span>}
                  {selected.branch && <span className="badge badge-navy">{selected.branch}</span>}
                </div>
              </div>
            </div>

            {selected.bio && (
              <div style={{ background: 'var(--cream)', borderRadius: 8, padding: 14, marginBottom: 16 }}>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-mid)', lineHeight: 1.6 }}>{selected.bio}</p>
              </div>
            )}

            <div className="card" style={{ marginBottom: 16 }}>
              <div className="contact-item"><div className="icon">📍</div><span>{selected.location || 'N/A'}</span></div>
              <div className="contact-item"><div className="icon">📞</div><span>{selected.phone || 'N/A'}</span></div>
              <div className="contact-item"><div className="icon">📧</div><span>{selected.email}</span></div>
              {selected.linkedin && <div className="contact-item"><div className="icon">🔗</div><a href={selected.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--info)', fontSize: '0.88rem' }}>LinkedIn Profile</a></div>}
            </div>

            {selected.skills?.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <p style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-mid)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>Skills</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {selected.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => { handleConnect(selected); setSelected(null); }}>Connect</button>
              {selected.email && <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => window.open(`mailto:${selected.email}`)}>Send Email</button>}
              {selected.linkedin && <button className="btn btn-outline-gold btn-sm" onClick={() => window.open(selected.linkedin, '_blank')}>LinkedIn</button>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
