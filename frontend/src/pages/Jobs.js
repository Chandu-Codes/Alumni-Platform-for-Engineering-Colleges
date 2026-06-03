import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useToast } from '../components/Toast';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  const [form, setForm] = useState({ title: '', company: '', location: '', type: 'Full-time', experience: '', salary: '', description: '', skills: '', deadline: '' });

  useEffect(() => { axios.get('/api/jobs').then(r => setJobs(r.data)).finally(() => setLoading(false)); }, []);

  const filtered = jobs.filter(j => {
    const q = search.toLowerCase();
    const matchSearch = !search || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q);
    const matchType = !typeFilter || j.type === typeFilter;
    return matchSearch && matchType;
  });

  const apply = async (id) => {
    try {
      await axios.post(`/api/jobs/${id}/apply`);
      setJobs(js => js.map(j => j.id === id ? { ...j, applicants: j.applicants + 1 } : j));
      toast('Application submitted! Good luck! 🚀', 'success');
    } catch { toast('Error submitting application', 'error'); }
  };

  const createJob = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/jobs', { ...form, skills: form.skills.split(',').map(s => s.trim()) });
      setJobs(js => [res.data, ...js]);
      setShowCreate(false);
      toast('Job posted successfully!', 'success');
    } catch { toast('Error', 'error'); }
  };

  if (loading) return <div className="page-content"><div className="loading-spinner"><div className="spinner" /></div></div>;

  const companyInitial = (name) => name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="page-content">
      <div className="page-header page-header-row">
        <div><h1>Job Board</h1><p>{filtered.length} opportunities from alumni</p></div>
        <button className="btn btn-gold" onClick={() => setShowCreate(true)}>+ Post a Job</button>
      </div>

      <div className="filter-bar">
        <div className="search-bar">
          <span>🔍</span>
          <input placeholder="Search jobs, companies, skills..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['', 'Full-time', 'Part-time', 'Internship', 'Contract'].map(t => (
          <button key={t} className={`btn btn-sm ${typeFilter === t ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setTypeFilter(t)}>
            {t || 'All Types'}
          </button>
        ))}
      </div>

      <div className="jobs-list">
        {filtered.map(job => (
          <div key={job.id} className="job-card">
            <div className="job-logo">{companyInitial(job.company)}</div>
            <div className="job-info">
              <div className="job-title">{job.title}</div>
              <div className="job-company">{job.company} · {job.location}</div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-mid)', margin: '8px 0', lineHeight: 1.5 }}>{job.description}</p>
              <div className="job-tags">
                <span className="badge badge-blue">{job.type}</span>
                <span className="badge badge-navy">{job.experience}</span>
                {job.skills?.slice(0, 3).map(s => <span key={s} className="skill-tag">{s}</span>)}
              </div>
              <div style={{ display: 'flex', gap: 16, marginTop: 8, fontSize: '0.78rem', color: 'var(--text-light)' }}>
                <span>👤 Posted by {job.postedByName}</span>
                <span>📅 {job.postedAt}</span>
                <span>⏰ Deadline: {job.deadline}</span>
              </div>
            </div>
            <div className="job-actions">
              <div className="job-salary">{job.salary}</div>
              <div className="job-posted">{job.applicants} applicants</div>
              <button className="btn btn-gold btn-sm" onClick={() => apply(job.id)}>Apply Now</button>
              <button className="btn btn-ghost btn-sm">Save</button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="empty-state"><div className="empty-icon">💼</div><h3>No jobs found</h3><p>Try different filters</p></div>
        )}
      </div>

      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 580 }}>
            <div className="modal-header"><h2>Post a Job</h2><button className="modal-close" onClick={() => setShowCreate(false)}>✕</button></div>
            <form onSubmit={createJob}>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Job Title</label><input className="form-input" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required /></div>
                <div className="form-group"><label className="form-label">Company</label><input className="form-input" value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))} required /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Location</label><input className="form-input" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} required /></div>
                <div className="form-group"><label className="form-label">Type</label>
                  <select className="form-input" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                    {['Full-time', 'Part-time', 'Internship', 'Contract', 'Freelance'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Experience</label><input className="form-input" value={form.experience} onChange={e => setForm(f => ({ ...f, experience: e.target.value }))} placeholder="e.g. 2-5 years" /></div>
                <div className="form-group"><label className="form-label">Salary Range</label><input className="form-input" value={form.salary} onChange={e => setForm(f => ({ ...f, salary: e.target.value }))} placeholder="e.g. 15-25 LPA" /></div>
              </div>
              <div className="form-group"><label className="form-label">Description</label><textarea className="form-input" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} required /></div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Skills (comma separated)</label><input className="form-input" value={form.skills} onChange={e => setForm(f => ({ ...f, skills: e.target.value }))} placeholder="React, Node.js, AWS" /></div>
                <div className="form-group"><label className="form-label">Application Deadline</label><input type="date" className="form-input" value={form.deadline} onChange={e => setForm(f => ({ ...f, deadline: e.target.value }))} /></div>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="submit" className="btn btn-gold" style={{ flex: 1 }}>Post Job</button>
                <button type="button" className="btn btn-ghost" onClick={() => setShowCreate(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
