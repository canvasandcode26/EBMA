import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X, Heart, CheckCircle2, Shield, AlertCircle } from 'lucide-react';

const PRESET_AMOUNTS = [500, 1500, 3000, 5000, 10000, 25000];

const IMPACT_NOTES = {
  500: 'Provides a month of nutritious supplements for a recovering child.',
  1500: 'Supports school books, uniforms, and learning kits for one rural student.',
  3000: 'Covers pre-operative diagnostic tests and dental screening for a cleft patient.',
  5000: 'Funds post-operative speech therapy and family travel assistance.',
  10000: 'Sponsors critical medical supplies for a child’s cleft lip/palate surgery.',
  25000: 'Sponsors a complete life-transforming cleft surgery and recovery care.',
};

export default function DonateModal({ isOpen, onClose }) {
  const [selectedPreset, setSelectedPreset] = useState(1500);
  const [customAmount, setCustomAmount] = useState('1500');
  const [frequency, setFrequency] = useState('once');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPan, setDonorPan] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const boxRef = useRef(null);

  useEffect(() => {
    if (isOpen && boxRef.current) {
      gsap.fromTo(
        boxRef.current,
        { opacity: 0, scale: 0.94, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: 'power2.out' }
      );
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const numericAmount = Number(customAmount);

  const handlePresetClick = (amt) => {
    setSelectedPreset(amt);
    setCustomAmount(String(amt));
    setError('');
  };

  const handleCustomChange = (e) => {
    const val = e.target.value;
    setCustomAmount(val);
    setSelectedPreset(null);
    if (val !== '' && Number(val) < 100) {
      setError('Minimum donation amount is ₹100.');
    } else {
      setError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customAmount || isNaN(numericAmount) || numericAmount < 100) {
      setError('Please enter an amount of at least ₹100 to proceed.');
      return;
    }
    if (!donorName.trim() || !donorEmail.trim()) {
      setError('Please enter your name and email for your 80G tax receipt.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={resetAndClose}>
      <div
        ref={boxRef}
        className="modal-box"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="donate-modal-title"
      >
        <button
          onClick={resetAndClose}
          aria-label="Close donation dialog"
          style={{
            position: 'absolute',
            top: 18,
            right: 18,
            background: '#f1f5f9',
            border: 'none',
            borderRadius: '50%',
            width: 36,
            height: 36,
            cursor: 'pointer',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <CheckCircle2 size={56} color="#14844c" style={{ marginBottom: 14 }} />
            <h2 id="donate-modal-title" style={{ marginBottom: 10 }}>
              Thank You, {donorName}!
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
              Your {frequency === 'monthly' ? 'monthly' : 'one-time'} contribution of{' '}
              <strong>₹{numericAmount.toLocaleString('en-IN')}</strong> to{' '}
              <strong>EBMA Foundation</strong> has been initiated. An 80G tax-exemption receipt
              will be sent to <strong>{donorEmail}</strong>.
            </p>
            <button className="btn btn-primary" onClick={resetAndClose}>
              Return to Website
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <span className="eyebrow">
              <Heart size={13} fill="currentColor" /> 80G Tax Exempt Contribution
            </span>
            <h2 id="donate-modal-title" style={{ fontSize: '1.65rem', marginBottom: 6 }}>
              Help a Child Smile & Learn
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              100% of your gift supports free cleft surgeries and rural education.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 8,
                background: '#f1f5f9',
                padding: 5,
                borderRadius: 10,
                marginTop: 16,
              }}
            >
              <button
                type="button"
                onClick={() => setFrequency('once')}
                style={{
                  padding: '9px',
                  borderRadius: 7,
                  border: 'none',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: frequency === 'once' ? '#ffffff' : 'transparent',
                  color: frequency === 'once' ? 'var(--brand-blue)' : 'var(--text-secondary)',
                }}
              >
                Give Once
              </button>
              <button
                type="button"
                onClick={() => setFrequency('monthly')}
                style={{
                  padding: '9px',
                  borderRadius: 7,
                  border: 'none',
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: frequency === 'monthly' ? '#ffffff' : 'transparent',
                  color: frequency === 'monthly' ? 'var(--brand-blue)' : 'var(--text-secondary)',
                }}
              >
                Give Monthly
              </button>
            </div>

            <div className="amount-grid">
              {PRESET_AMOUNTS.map((amt) => (
                <button
                  type="button"
                  key={amt}
                  className={`amount-pill ${selectedPreset === amt ? 'selected' : ''}`}
                  onClick={() => handlePresetClick(amt)}
                >
                  ₹{amt.toLocaleString('en-IN')}
                </button>
              ))}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="custom-amount">
                Or Enter Custom Amount (Minimum ₹100)
              </label>
              <div style={{ position: 'relative' }}>
                <span
                  style={{
                    position: 'absolute',
                    left: 14,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    fontWeight: 700,
                    color: 'var(--text-secondary)',
                  }}
                >
                  ₹
                </span>
                <input
                  id="custom-amount"
                  type="number"
                  min="100"
                  step="1"
                  className="form-control"
                  style={{ paddingLeft: 32, fontWeight: 700, fontSize: '1.05rem' }}
                  placeholder="Enter amount (min ₹100)"
                  value={customAmount}
                  onChange={handleCustomChange}
                />
              </div>
            </div>

            {selectedPreset && IMPACT_NOTES[selectedPreset] && (
              <div
                style={{
                  background: 'rgba(20, 132, 76, 0.08)',
                  color: '#115e37',
                  padding: '10px 14px',
                  borderRadius: 8,
                  fontSize: '0.85rem',
                  marginBottom: 16,
                  fontWeight: 500,
                }}
              >
                {IMPACT_NOTES[selectedPreset]}
              </div>
            )}

            <div className="form-group">
              <input
                type="text"
                className="form-control"
                placeholder="Full Name *"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
              <input
                type="email"
                className="form-control"
                placeholder="Email Address *"
                value={donorEmail}
                onChange={(e) => setDonorEmail(e.target.value)}
                required
              />
              <input
                type="text"
                className="form-control"
                placeholder="PAN (Optional for 80G)"
                value={donorPan}
                onChange={(e) => setDonorPan(e.target.value.toUpperCase())}
              />
            </div>

            {error && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  color: '#b91c1c',
                  background: '#fef2f2',
                  padding: '10px 12px',
                  borderRadius: 8,
                  fontSize: '0.85rem',
                  marginBottom: 14,
                }}
              >
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <button type="submit" className="btn btn-donate" style={{ width: '100%' }}>
              Proceed to Donate ₹{numericAmount >= 100 ? numericAmount.toLocaleString('en-IN') : '100+'}
            </button>

            <p
              style={{
                marginTop: 12,
                fontSize: '0.78rem',
                color: 'var(--text-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
              }}
            >
              <Shield size={13} /> Encrypted UPI, NetBanking & Card Gateway • 80G Certified
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
