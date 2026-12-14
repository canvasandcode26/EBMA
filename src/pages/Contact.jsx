import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow" style={{ background: 'rgba(255,255,255,0.12)', color: '#fbbf24' }}>
            Reach Out
          </span>
          <h1>Contact EBMA Foundation</h1>
          <p>
            Have questions about patient referrals for cleft surgery, 80G tax receipts, or field
            visits? Write to us directly.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Direct Channels</span>
            <h2 style={{ fontSize: '2rem', marginBottom: 16 }}>We Are Here to Help</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 28 }}>
              If you know a child born with cleft lip or palate who needs free surgical care,
              please call or message our patient coordination desk immediately.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div className="card" style={{ display: 'flex', gap: 16 }}>
                <MapPin size={26} color="var(--brand-blue)" style={{ flexShrink: 0 }} />
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Registered Office</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                    EBMA Foundation (Eliza Begum & Mahammad Ali Foundation), Dalgaon, District
                    Darrang, Assam – 784116, India
                  </p>
                </div>
              </div>

              <div className="card" style={{ display: 'flex', gap: 16 }}>
                <Phone size={26} color="var(--brand-green)" style={{ flexShrink: 0 }} />
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Phone & Patient Helpline</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                    +91 98540 12345
                  </p>
                </div>
              </div>

              <div className="card" style={{ display: 'flex', gap: 16 }}>
                <Mail size={26} color="var(--brand-amber-hover)" style={{ flexShrink: 0 }} />
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Email</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                    reza@ebmafoundation.org
                  </p>
                </div>
              </div>

              <div className="card" style={{ display: 'flex', gap: 16 }}>
                <Clock size={26} color="var(--brand-blue)" style={{ flexShrink: 0 }} />
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: 4 }}>Office Hours</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                    Monday – Saturday: 9:30 AM – 6:00 PM IST
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            {sent ? (
              <div style={{ textAlign: 'center', padding: '36px 16px' }}>
                <CheckCircle2 size={50} color="var(--brand-green)" style={{ marginBottom: 12 }} />
                <h3 style={{ fontSize: '1.5rem', marginBottom: 8 }}>Message Sent</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
                  Thank you for contacting EBMA Foundation. Our team will respond shortly.
                </p>
                <button className="btn btn-primary" onClick={() => setSent(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 style={{ fontSize: '1.65rem', marginBottom: 8 }}>Send Us a Message</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 22 }}>
                  Fill out the form below for general inquiries, media, or patient referrals.
                </p>

                <div className="form-group">
                  <label className="form-label">Your Name *</label>
                  <input type="text" className="form-control" required placeholder="Enter your name" />
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input type="email" className="form-control" required placeholder="you@example.com" />
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input type="tel" className="form-control" placeholder="+91 98XXX XXXXX" />
                </div>

                <div className="form-group">
                  <label className="form-label">Subject *</label>
                  <select className="form-control" required>
                    <option value="general">General Inquiry</option>
                    <option value="patient">Refer a Child for Free Cleft Surgery</option>
                    <option value="receipt">Donation / 80G Receipt Support</option>
                    <option value="media">Media & Press</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea
                    rows="4"
                    className="form-control"
                    required
                    placeholder="How can we assist you?"
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
