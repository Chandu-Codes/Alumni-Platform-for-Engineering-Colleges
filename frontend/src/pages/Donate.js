import React, { useState } from 'react';
import { useToast } from '../components/Toast';

const AMOUNTS = [500, 1000, 2500, 5000, 10000];
const CAUSES = [
  { id: 'scholarship', icon: '🎓', title: 'Student Scholarships', desc: 'Fund scholarships for deserving students who cannot afford tuition fees.' },
  { id: 'lab', icon: '🔬', title: 'Lab Infrastructure', desc: 'Upgrade labs with modern equipment and cutting-edge technology.' },
  { id: 'sports', icon: '🏅', title: 'Sports & Cultural', desc: 'Support sports teams and cultural events on campus.' },
  { id: 'library', icon: '📚', title: 'Library & Resources', desc: 'Add new books, journals, and digital resources to the library.' },
];

export default function Donate() {
  const [amount, setAmount] = useState(1000);
  const [custom, setCustom] = useState('');
  const [cause, setCause] = useState('scholarship');
  const [step, setStep] = useState(1);
  const [payInfo, setPayInfo] = useState({ name: '', card: '', expiry: '', cvv: '' });
  const toast = useToast();

  const finalAmount = custom ? parseInt(custom) : amount;

  const handleDonate = (e) => {
    e.preventDefault();
    toast(`Thank you! ₹${finalAmount.toLocaleString()} donated successfully! 💛`, 'success');
    setStep(3);
  };

  if (step === 3) return (
    <div className="page-content">
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <div style={{ fontSize: '4rem', marginBottom: 20 }}>🎉</div>
        <h1 style={{ color: 'var(--navy)', marginBottom: 12 }}>Thank You!</h1>
        <p style={{ color: 'var(--text-mid)', fontSize: '1rem', marginBottom: 8 }}>Your donation of <strong>₹{finalAmount.toLocaleString()}</strong> has been received.</p>
        <p style={{ color: 'var(--text-light)', fontSize: '0.88rem', marginBottom: 32 }}>A receipt has been sent to your registered email address.</p>
        <button className="btn btn-gold btn-lg" onClick={() => setStep(1)}>Make Another Donation</button>
      </div>
    </div>
  );

  return (
    <div className="page-content">
      <div className="page-header"><h1>Make a Donation</h1><p>Support your alma mater and future engineers</p></div>

      <div className="donate-card">
        <h2>Give Back to CBIT</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 8, lineHeight: 1.6, maxWidth: 560, margin: '8px auto 0' }}>
          Your contribution directly impacts students, infrastructure, and the overall quality of education at our institution. Every rupee counts.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginTop: 24 }}>
          {[['₹48L+', 'Raised'], ['320+', 'Donors'], ['45', 'Scholarships']].map(([v, l]) => (
            <div key={l} style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '1.6rem', fontWeight: 700, fontFamily: 'Playfair Display, serif', color: 'var(--gold)' }}>{v}</p>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>{l}</span>
            </div>
          ))}
        </div>
      </div>

      {step === 1 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div>
            <div className="card" style={{ marginBottom: 20 }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--navy)', marginBottom: 16 }}>Select Cause</h3>
              {CAUSES.map(c => (
                <div key={c.id} onClick={() => setCause(c.id)} style={{ display: 'flex', gap: 12, padding: '12px', borderRadius: 8, cursor: 'pointer', marginBottom: 8, border: `2px solid ${cause === c.id ? 'var(--gold)' : 'var(--border)'}`, background: cause === c.id ? 'rgba(201,168,76,0.05)' : 'transparent', transition: 'all 0.2s' }}>
                  <span style={{ fontSize: '1.5rem' }}>{c.icon}</span>
                  <div><p style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--navy)' }}>{c.title}</p><p style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: 2 }}>{c.desc}</p></div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '1rem', color: 'var(--navy)', marginBottom: 16 }}>Select Amount</h3>
            <div className="donate-amounts">
              {AMOUNTS.map(a => (
                <button key={a} className={`donate-amount-btn ${amount === a && !custom ? 'selected' : ''}`} onClick={() => { setAmount(a); setCustom(''); }}>
                  ₹{a.toLocaleString()}
                </button>
              ))}
            </div>
            <div className="form-group" style={{ marginTop: 16 }}>
              <label className="form-label">Custom Amount (₹)</label>
              <input className="form-input" type="number" value={custom} onChange={e => { setCustom(e.target.value); setAmount(0); }} placeholder="Enter amount" min="100" />
            </div>
            <div style={{ background: 'var(--cream)', borderRadius: 10, padding: 16, marginTop: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-mid)' }}>Donation Amount</span>
                <span style={{ fontWeight: 700, color: 'var(--navy)' }}>₹{finalAmount.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-mid)' }}>Cause</span>
                <span style={{ fontWeight: 600, color: 'var(--navy)', fontSize: '0.85rem' }}>{CAUSES.find(c => c.id === cause)?.title}</span>
              </div>
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10, marginTop: 10, display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 700, color: 'var(--navy)' }}>Total</span>
                <span style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--gold)' }}>₹{finalAmount.toLocaleString()}</span>
              </div>
            </div>
            <button className="btn btn-gold btn-lg" style={{ width: '100%', marginTop: 16 }} onClick={() => setStep(2)} disabled={!finalAmount || finalAmount < 100}>
              Proceed to Payment →
            </button>
            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-light)', marginTop: 10 }}>🔒 Secure payment · 80G Tax benefits applicable</p>
          </div>
        </div>
      )}

      {step === 2 && (
        <div style={{ maxWidth: 480, margin: '0 auto' }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ color: 'var(--navy)' }}>Payment Details</h3>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>Amount: <strong style={{ color: 'var(--gold)' }}>₹{finalAmount.toLocaleString()}</strong></span>
            </div>
            <form onSubmit={handleDonate}>
              <div className="form-group"><label className="form-label">Cardholder Name</label><input className="form-input" value={payInfo.name} onChange={e => setPayInfo(p => ({ ...p, name: e.target.value }))} placeholder="As on card" required /></div>
              <div className="form-group"><label className="form-label">Card Number</label><input className="form-input" value={payInfo.card} onChange={e => setPayInfo(p => ({ ...p, card: e.target.value }))} placeholder="1234 5678 9012 3456" maxLength={19} required /></div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Expiry</label><input className="form-input" value={payInfo.expiry} onChange={e => setPayInfo(p => ({ ...p, expiry: e.target.value }))} placeholder="MM/YY" required /></div>
                <div className="form-group"><label className="form-label">CVV</label><input className="form-input" value={payInfo.cvv} onChange={e => setPayInfo(p => ({ ...p, cvv: e.target.value }))} placeholder="•••" maxLength={3} required /></div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
                <button type="submit" className="btn btn-gold" style={{ flex: 1 }}>Donate ₹{finalAmount.toLocaleString()} →</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
