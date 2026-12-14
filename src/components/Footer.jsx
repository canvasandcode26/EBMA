import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';

export default function Footer({ onOpenDonate }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div
              style={{
                background: '#ffffff',
                display: 'inline-block',
                padding: '8px 14px',
                borderRadius: 10,
                marginBottom: 16,
              }}
            >
              <img src="/logo.webp" alt="EBMA Foundation" style={{ height: 48 }} />
            </div>
            <p style={{ fontSize: '0.92rem', lineHeight: 1.65, marginBottom: 18 }}>
              Eliza Begum & Mahammad Ali Foundation (EBMA Foundation) uplifts underserved
              communities across India through free cleft reconstructive care, rural schooling,
              and pediatric nutrition.
            </p>
            <button className="btn btn-donate" onClick={onOpenDonate}>
              <Heart size={15} fill="currentColor" /> Support Our Mission
            </button>
          </div>

          <div>
            <h4>About & Impact</h4>
            <ul className="footer-links">
              <li><Link to="/about">About EBMA Foundation</Link></li>
              <li><Link to="/our-story">Our Story (Since 2014)</Link></li>
              <li><Link to="/resources">Annual & Audit Reports</Link></li>
              <li><Link to="/blog">Field Stories & Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4>Get Involved</h4>
            <ul className="footer-links">
              <li><Link to="/get-involved?tab=volunteer">Volunteer With Us</Link></li>
              <li><Link to="/get-involved?tab=csr">CSR Partnerships (CSR-1)</Link></li>
              <li><Link to="/get-involved?tab=center">Start / Partner a Center</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4>Head Office</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', gap: 8 }}>
                <MapPin size={18} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>Dalgaon, District Darrang, Assam – 784116, India</span>
              </li>
              <li style={{ display: 'flex', gap: 8 }}>
                <Phone size={16} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>+91 98540 12345</span>
              </li>
              <li style={{ display: 'flex', gap: 8 }}>
                <Mail size={16} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>reza@ebmafoundation.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingTop: 22,
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            fontSize: '0.84rem',
            color: '#94a3b8',
          }}
        >
          <span>© {new Date().getFullYear()} EBMA Foundation. All rights reserved.</span>
          <span>Registered under Societies Registration Act XXI of 1860 • 12A • 80G • CSR-1</span>
        </div>
      </div>
    </footer>
  );
}
