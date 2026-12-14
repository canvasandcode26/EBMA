import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, Eye, Target, Award, ArrowRight } from 'lucide-react';
import { STORY_MILESTONES } from '../data/siteData';

const VALUES = [
  { title: 'Compassion', desc: 'Every child and family is treated with unconditional dignity and empathy.' },
  { title: 'Transparency', desc: '100% auditable fund utilization with annual disclosures and 80G compliance.' },
  { title: 'Partnership', desc: 'Working hand-in-hand with surgeons, rural teachers, and local panchayats.' },
  { title: 'Sustainability', desc: 'Building lasting community capacity rather than temporary charity.' },
];

export default function About({ onOpenDonate }) {
  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow" style={{ background: 'rgba(255,255,255,0.12)', color: '#fbbf24' }}>
            About EBMA Foundation
          </span>
          <h1>Uplifting Lives Through Healthcare & Education</h1>
          <p>
            Established in 2014 as Eliza Begum & Mahammad Ali Foundation, we bridge critical gaps
            in pediatric cleft surgery, maternal nutrition, and rural schooling across India.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container grid-2">
          <div className="card" style={{ borderTop: '4px solid var(--brand-blue)' }}>
            <Eye size={32} color="var(--brand-blue)" style={{ marginBottom: 14 }} />
            <h2 style={{ fontSize: '1.65rem', marginBottom: 10 }}>Our Vision</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              A society where every child—regardless of geography or family income—has access to
              timely medical care, quality education, and the confidence to thrive.
            </p>
          </div>

          <div className="card" style={{ borderTop: '4px solid var(--brand-green)' }}>
            <Target size={32} color="var(--brand-green)" style={{ marginBottom: 14 }} />
            <h2 style={{ fontSize: '1.65rem', marginBottom: 10 }}>Our Mission</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              To eliminate untreated cleft conditions through free surgical missions and empower
              first-generation learners through community-led schools like Sanskriti Vidyapeeth.
            </p>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--bg-tint)', padding: '80px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 16,
              marginBottom: 40,
            }}
          >
            <div>
              <span className="eyebrow">Our Story</span>
              <h2 style={{ fontSize: '2.15rem' }}>From a Village Classroom to Nationwide Care</h2>
            </div>
            <Link to="/our-story" className="btn btn-primary">
              Explore Full Our Story Page <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-2">
            {STORY_MILESTONES.map((m) => (
              <div key={m.year} className="card">
                <span
                  style={{
                    display: 'inline-block',
                    background: 'var(--brand-blue)',
                    color: '#ffffff',
                    fontWeight: 700,
                    padding: '4px 12px',
                    borderRadius: 6,
                    fontSize: '0.85rem',
                    marginBottom: 10,
                  }}
                >
                  {m.year}
                </span>
                <h3 style={{ fontSize: '1.3rem', marginBottom: 8 }}>{m.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div style={{ maxWidth: 600, marginBottom: 38 }}>
            <span className="eyebrow">Core Principles</span>
            <h2 style={{ fontSize: '2.1rem' }}>What Guides Every Program</h2>
          </div>

          <div className="grid-2">
            {VALUES.map((val) => (
              <div key={val.title} className="card" style={{ display: 'flex', gap: 16 }}>
                <Award size={28} color="var(--brand-amber-hover)" style={{ flexShrink: 0 }} />
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: 6 }}>{val.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{val.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 56,
              background: 'var(--brand-blue-dark)',
              color: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              padding: '40px 36px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 20,
            }}
          >
            <div>
              <h3 style={{ color: '#ffffff', fontSize: '1.6rem', marginBottom: 6 }}>
                Stand With Our Grassroots Teams
              </h3>
              <p style={{ color: '#cbd5e1' }}>
                Your contribution directly funds surgeries, medicines, and rural classrooms.
              </p>
            </div>
            <button className="btn btn-donate" onClick={onOpenDonate}>
              <HeartHandshake size={18} /> Contribute Today
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
