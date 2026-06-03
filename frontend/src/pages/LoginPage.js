import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

const BRANCHES = ['Computer Science', 'Information Technology', 'Electronics & Communication', 'Electrical Engineering', 'Mechanical Engineering', 'Civil Engineering', 'Chemical Engineering'];
const BATCHES = Array.from({ length: 30 }, (_, i) => String(2024 - i));

export default function LoginPage() {
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', name: '', batch: '', branch: '', company: '', designation: '', location: '', phone: '' });
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const fillDemo = (role) => {
    if (role === 'admin') setForm(f => ({ ...f, email: 'admin@alumni.edu', password: 'admin123' }));
    else setForm(f => ({ ...f, email: 'rahul@alumni.edu', password: 'password123' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
        toast('Welcome back! 🎓', 'success');
      } else {
        await register(form);
        toast('Account created successfully!', 'success');
      }
      navigate('/dashboard');
    } catch (err) {
      toast(err.response?.data?.message || 'Something went wrong', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-brand">AlumniConnect</div>
        <p style={{ color: 'rgba(201,168,76,0.8)', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 16 }}>Engineering College Alumni Network</p>
        <p className="auth-tagline">
          Reconnect with your batchmates, discover career opportunities, and give back to the community that shaped you.
        </p>
        <div className="auth-stats">
          <div className="auth-stat"><p>5,000+</p><span>Alumni</span></div>
          <div className="auth-stat"><p>200+</p><span>Companies</span></div>
          <div className="auth-stat"><p>15+</p><span>Batches</span></div>
        </div>
      </div>

      <div className="auth-right">
        <h2 className="auth-form-title">{mode === 'login' ? 'Welcome Back' : 'Join the Network'}</h2>
        <p className="auth-form-sub">{mode === 'login' ? 'Sign in to your alumni account' : 'Create your alumni profile'}</p>

        {mode === 'login' && (
          <div className="demo-creds">
            <p>Demo Credentials</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
              <button className="btn btn-sm btn-outline" onClick={() => fillDemo('alumni')}>Alumni Login</button>
              <button className="btn btn-sm btn-outline" onClick={() => fillDemo('admin')}>Admin Login</button>
            </div>
            <div style={{ marginTop: 8, fontSize: '0.78rem', color: '#888' }}>
              Alumni: <code>rahul@alumni.edu</code> / <code>password123</code>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" value={form.name} onChange={set('name')} placeholder="Your full name" required />
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input className="form-input" type="email" value={form.email} onChange={set('email')} placeholder="your@email.com" required />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" value={form.password} onChange={set('password')} placeholder="••••••••" required />
          </div>

          {mode === 'register' && (
            <>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Batch Year</label>
                  <select className="form-input" value={form.batch} onChange={set('batch')} required>
                    <option value="">Select batch</option>
                    {BATCHES.map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Branch</label>
                  <select className="form-input" value={form.branch} onChange={set('branch')} required>
                    <option value="">Select branch</option>
                    {BRANCHES.map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Company</label>
                  <input className="form-input" value={form.company} onChange={set('company')} placeholder="Current employer" />
                </div>
                <div className="form-group">
                  <label className="form-label">Designation</label>
                  <input className="form-input" value={form.designation} onChange={set('designation')} placeholder="Your role" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input className="form-input" value={form.location} onChange={set('location')} placeholder="City" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input className="form-input" value={form.phone} onChange={set('phone')} placeholder="+91-XXXXXXXXXX" />
                </div>
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 8 }} disabled={loading}>
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In →' : 'Create Account →'}
          </button>
        </form>

        <div className="auth-switch">
          {mode === 'login' ? (
            <span>New alumnus? <button onClick={() => setMode('register')}>Create account</button></span>
          ) : (
            <span>Already registered? <button onClick={() => setMode('login')}>Sign in</button></span>
          )}
        </div>
      </div>
    </div>
  );
}
