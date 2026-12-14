import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Users, Building2, MapPin, CheckCircle2 } from 'lucide-react';

export default function GetInvolved() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'volunteer';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [submittedType, setSubmittedType] = useState('');

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['volunteer', 'csr', 'center'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const switchTab = (tab) => {
    setActiveTab(tab);
    setSubmittedType('');
    setSearchParams({ tab });
  };

  const handleFormSubmit = (e, label) => {
    e.preventDefault();
    setSubmittedType(label);
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow" style={{ background: 'rgba(255,255,255,0.12)', color: '#fbbf24' }}>
            Collaborate With EBMA Foundation
          </span>
          <h1>Get Involved</h1>
          <p>
            Whether you are an individual volunteer, a corporate CSR team, or a community leader
            looking to establish a local center, let’s build impact together.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container" style={{ maxWidth: 880 }}>
          <div className="tab-bar">
            <button
              type="button"
              className={`tab-btn ${activeTab === 'volunteer' ? 'active' : ''}`}
              onClick={() => switchTab('volunteer')}
            >
              <Users size={18} /> 1. Volunteer With Us
            </button>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'csr' ? 'active' : ''}`}
              onClick={() => switchTab('csr')}
            >
              <Building2 size={18} /> 2. CSR Partnership
            </button>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'center' ? 'active' : ''}`}
              onClick={() => switchTab('center')}
            >
              <MapPin size={18} /> 3. Start / Partner a Center
            </button>
          </div>

          {submittedType ? (
            <div className="card" style={{ textAlign: 'center', padding: '48px 28px' }}>
              <CheckCircle2 size={52} color="var(--brand-green)" style={{ marginBottom: 14 }} />
              <h2 style={{ marginBottom: 10 }}>{submittedType} Received!</h2>
              <p style={{ color: 'var(--text-secondary)', maxWidth: 520, margin: '0 auto 24px' }}>
                Thank you for stepping forward with EBMA Foundation. Our program coordinator will
                review your details and reach out within 2 working days.
              </p>
              <button className="btn btn-primary" onClick={() => setSubmittedType('')}>
                Submit Another Response
              </button>
            </div>
          ) : (
            <>
              {activeTab === 'volunteer' && (
                <form
                  className="card"
                  onSubmit={(e) => handleFormSubmit(e, 'Volunteer Application')}
                >
                  <span className="eyebrow">Individual & Medical Volunteering</span>
                  <h2 style={{ fontSize: '1.75rem', marginBottom: 8 }}>Volunteer Registration</h2>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
                    Join our field screening camps, rural teaching fellowships, or digital
                    storytelling initiatives.
                  </p>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Full Name *</label>
                      <input type="text" className="form-control" required placeholder="Your full name" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input type="email" className="form-control" required placeholder="you@example.com" />
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Phone / WhatsApp Number *</label>
                      <input type="tel" className="form-control" required placeholder="+91 98XXX XXXXX" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">City & State *</label>
                      <input type="text" className="form-control" required placeholder="e.g., Guwahati, Assam" />
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Area of Interest *</label>
                      <select className="form-control" required>
                        <option value="">Select volunteer track</option>
                        <option value="medical">Medical / Dental / Surgical Camp Support</option>
                        <option value="teaching">Rural School Teaching & Mentoring</option>
                        <option value="nutrition">Community Health & Nutrition Outreach</option>
                        <option value="media">Photography, Content & Fundraising</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Availability *</label>
                      <select className="form-control" required>
                        <option value="weekends">Weekends Only</option>
                        <option value="camp">Event / Surgical Camp Basis</option>
                        <option value="fulltime">1–3 Months Fellowship</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Relevant Skills or Background</label>
                    <textarea
                      rows="4"
                      className="form-control"
                      placeholder="Tell us briefly about your profession, languages spoken, or past volunteering..."
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Submit Volunteer Application
                  </button>
                </form>
              )}

              {activeTab === 'csr' && (
                <form
                  className="card"
                  onSubmit={(e) => handleFormSubmit(e, 'CSR Partnership Proposal')}
                >
                  <span className="eyebrow">Corporate Social Responsibility (CSR-1)</span>
                  <h2 style={{ fontSize: '1.75rem', marginBottom: 8 }}>CSR Partnership Inquiry</h2>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
                    EBMA Foundation is CSR-1 registered and 12A/80G certified. Collaborate with us on
                    high-impact healthcare and education programs.
                  </p>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Company / Organization Name *</label>
                      <input type="text" className="form-control" required placeholder="Organization legal name" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Contact Person & Designation *</label>
                      <input type="text" className="form-control" required placeholder="Name, CSR Head / HR" />
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Corporate Email *</label>
                      <input type="email" className="form-control" required placeholder="csr@company.com" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number *</label>
                      <input type="tel" className="form-control" required placeholder="+91 98XXX XXXXX" />
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Focus Area for CSR Grant *</label>
                      <select className="form-control" required>
                        <option value="">Select thematic focus</option>
                        <option value="cleft">Sponsor Cleft Surgeries (Smile for Life)</option>
                        <option value="school">Rural School Infrastructure & Digital Labs</option>
                        <option value="nutrition">Poshan Prabal Pediatric Nutrition</option>
                        <option value="employee">Employee Volunteering & Payroll Giving</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Estimated Annual CSR Budget</label>
                      <select className="form-control">
                        <option value="5-15L">₹5 Lakhs – ₹15 Lakhs</option>
                        <option value="15-50L">₹15 Lakhs – ₹50 Lakhs</option>
                        <option value="50L+">₹50 Lakhs & Above</option>
                        <option value="custom">Exploratory Discussion</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Project Objectives & Preferred Geography</label>
                    <textarea
                      rows="4"
                      className="form-control"
                      placeholder="Share your CSR mandate, target districts, or reporting requirements..."
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Request CSR Deck & Callback
                  </button>
                </form>
              )}

              {activeTab === 'center' && (
                <form
                  className="card"
                  onSubmit={(e) => handleFormSubmit(e, 'Center Partnership Request')}
                >
                  <span className="eyebrow">Community Infrastructure</span>
                  <h2 style={{ fontSize: '1.75rem', marginBottom: 8 }}>
                    Start or Partner a Learning / Health Center
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
                    Have community space, a clinic, or local grassroots network? Partner with us to
                    launch an EBMA remedial education center or cleft screening outpost.
                  </p>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Applicant / Host Institution Name *</label>
                      <input type="text" className="form-control" required placeholder="Individual, Trust, or Hospital" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Contact Number *</label>
                      <input type="tel" className="form-control" required placeholder="+91 98XXX XXXXX" />
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input type="email" className="form-control" required placeholder="contact@domain.org" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Proposed District & State *</label>
                      <input type="text" className="form-control" required placeholder="District, State, PIN" />
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Type of Center *</label>
                      <select className="form-control" required>
                        <option value="">Select center model</option>
                        <option value="learning">Rural Foundational Learning Center</option>
                        <option value="screening">Cleft & Dental Screening Outpost</option>
                        <option value="hospital">Partner Surgical Hospital</option>
                        <option value="nutrition">Maternal & Child Nutrition Hub</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Available Space / Facility Status</label>
                      <select className="form-control">
                        <option value="owned">Space / Premises Ready</option>
                        <option value="community">Community Hall / Panchayat Support</option>
                        <option value="need-support">Need Infrastructure Support</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Community Need & Local Context *</label>
                    <textarea
                      rows="4"
                      required
                      className="form-control"
                      placeholder="Describe the local population, approximate number of children, and existing facilities..."
                    />
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Submit Center Proposal
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
