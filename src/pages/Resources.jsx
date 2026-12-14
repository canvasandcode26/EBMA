import React, { useState } from 'react';
import { FileText, Download, ShieldCheck, CheckCircle } from 'lucide-react';
import { ANNUAL_REPORTS, OTHER_REPORTS } from '../data/siteData';

export default function Resources() {
  const [downloadedTitle, setDownloadedTitle] = useState('');

  const triggerDownloadFeedback = (title) => {
    setDownloadedTitle(title);
    setTimeout(() => setDownloadedTitle(''), 4000);
  };

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow" style={{ background: 'rgba(255,255,255,0.12)', color: '#fbbf24' }}>
            Accountability & Disclosures
          </span>
          <h1>Resources, Annual Reports & Audits</h1>
          <p>
            Public transparency is foundational to our work. Explore our yearly impact reports,
            audited financial statements, and statutory compliance records.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          {downloadedTitle && (
            <div
              style={{
                background: 'rgba(20, 132, 76, 0.12)',
                border: '1px solid var(--brand-green)',
                color: '#115e37',
                padding: '14px 18px',
                borderRadius: 10,
                marginBottom: 28,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontWeight: 600,
              }}
            >
              <CheckCircle size={18} />
              <span>Preparing PDF download for: {downloadedTitle}</span>
            </div>
          )}

          <div style={{ marginBottom: 60 }}>
            <span className="eyebrow">Yearly Reviews</span>
            <h2 style={{ fontSize: '2rem', marginBottom: 24 }}>Annual Impact Reports</h2>

            <div className="grid-2">
              {ANNUAL_REPORTS.map((rep) => (
                <div
                  key={rep.year}
                  className="card"
                  style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 12,
                      }}
                    >
                      <span
                        style={{
                          background: 'var(--bg-tint)',
                          color: 'var(--brand-blue)',
                          fontWeight: 700,
                          padding: '4px 12px',
                          borderRadius: 6,
                          fontSize: '0.85rem',
                        }}
                      >
                        FY {rep.year}
                      </span>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        {rep.size}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: 8 }}>{rep.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 20 }}>
                      {rep.highlights}
                    </p>
                  </div>

                  <button
                    className="btn btn-outline"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={() => triggerDownloadFeedback(rep.title)}
                  >
                    <Download size={16} /> Download Report
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="eyebrow">Governance & Studies</span>
            <h2 style={{ fontSize: '2rem', marginBottom: 24 }}>
              Financial Audits, Legal Certificates & Other Reports
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {OTHER_REPORTS.map((doc) => (
                <div
                  key={doc.title}
                  className="card"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 16,
                    padding: '20px 26px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <FileText size={28} color="var(--brand-blue)" />
                    <div>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-green)' }}>
                        {doc.category} • {doc.code}
                      </div>
                      <h3 style={{ fontSize: '1.1rem' }}>{doc.title}</h3>
                    </div>
                  </div>

                  <button
                    className="btn btn-primary"
                    onClick={() => triggerDownloadFeedback(doc.title)}
                  >
                    <Download size={15} /> Download PDF
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div
            className="card"
            style={{
              marginTop: 48,
              background: 'var(--bg-tint)',
              border: 'none',
              display: 'flex',
              gap: 16,
              alignItems: 'flex-start',
            }}
          >
            <ShieldCheck size={30} color="var(--brand-green)" style={{ flexShrink: 0 }} />
            <div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: 4 }}>Statutory Registration Details</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                EBMA Foundation is registered under the Societies Registration Act XXI of 1860,
                holds valid Section 12A and 80G certificates under the Income Tax Act, and is
                registered on the MCA CSR-1 portal for corporate social responsibility grants.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
