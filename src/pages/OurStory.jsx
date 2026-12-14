import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, Heart } from 'lucide-react';
import { STORY_MILESTONES } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function OurStory({ onOpenDonate }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.milestone-item', {
        scrollTrigger: {
          trigger: '.timeline-wrap',
          start: 'top 80%',
        },
        x: -28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.16,
        ease: 'power2.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow" style={{ background: 'rgba(255,255,255,0.12)', color: '#fbbf24' }}>
            Our Journey
          </span>
          <h1>Our Story: A Decade of Restoring Smiles & Hope</h1>
          <p>
            How a commitment to honor Eliza Begum and Mahammad Ali grew into a multi-district
            movement for child health and rural education.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <span className="eyebrow">Why We Started</span>
            <h2 style={{ fontSize: '2.15rem', marginBottom: 16 }}>
              No Child Should Live in Silence Because of a Treatable Condition
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
              In rural districts across Assam and Eastern India, thousands of children born with
              cleft lip and palate face social isolation, malnutrition, and difficulty speaking—not
              because medical science lacks a cure, but because families cannot afford surgery or
              hospital travel.
            </p>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
              Alongside healthcare, we saw remote villages where children walked miles without a
              primary school. That dual reality shaped EBMA Foundation’s twin pillars:
              <strong> Smile for Life</strong> in healthcare and <strong>Sanskriti Vidyapeeth</strong> in
              education.
            </p>
            <button className="btn btn-donate" onClick={onOpenDonate}>
              <Heart size={16} fill="currentColor" /> Be Part of Our Next Chapter
            </button>
          </div>

          <div className="card" style={{ background: 'var(--bg-tint)', border: 'none', padding: 36 }}>
            <Quote size={36} color="var(--brand-blue)" style={{ marginBottom: 14 }} />
            <p
              style={{
                fontFamily: 'Fraunces, serif',
                fontSize: '1.35rem',
                color: 'var(--brand-blue-dark)',
                marginBottom: 16,
              }}
            >
              “Too many cleft conditions in India go untreated due to cost and lack of awareness.
              With every surgery we complete, a child finds their smile, confidence, and place in
              the world again.”
            </p>
            <div style={{ fontWeight: 700 }}>— Reza Parvez</div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              General Secretary, EBMA Foundation
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: '#ffffff', padding: '80px 0', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container timeline-wrap" style={{ maxWidth: 860 }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="eyebrow">Milestones</span>
            <h2 style={{ fontSize: '2.1rem' }}>Key Chapters Since 2014</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {STORY_MILESTONES.map((step) => (
              <div
                key={step.year}
                className="card milestone-item"
                style={{ borderLeft: '5px solid var(--brand-green)' }}
              >
                <div style={{ fontWeight: 800, color: 'var(--brand-green)', fontSize: '0.95rem' }}>
                  {step.year}
                </div>
                <h3 style={{ fontSize: '1.35rem', margin: '4px 0 8px' }}>{step.title}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
