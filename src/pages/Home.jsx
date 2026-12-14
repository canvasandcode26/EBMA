import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Heart, ShieldCheck, BookOpen, Stethoscope, Users } from 'lucide-react';
import { FOCUS_AREAS, IMPACT_STATS, BLOG_POSTS } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function Home({ onOpenDonate }) {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-animate', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.from('.program-card', {
        scrollTrigger: {
          trigger: '.programs-section',
          start: 'top 80%',
        },
        y: 32,
        opacity: 0,
        duration: 0.65,
        stagger: 0.15,
        ease: 'power2.out',
      });

      document.querySelectorAll('.counter-value').forEach((el) => {
        const target = Number(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.impact-band',
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.floor(obj.val).toLocaleString('en-IN') + suffix;
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow hero-animate">
              <ShieldCheck size={15} /> Transforming & Uplifting Communities Since 2014
            </span>
            <h1 className="hero-title hero-animate">
              Every Child Deserves a <span>Healthy Smile</span> & a Bright Classroom.
            </h1>
            <p className="hero-desc hero-animate">
              EBMA Foundation works across underserved regions of India to deliver 100% free
              cleft surgeries, foundational rural schooling, and pediatric nutrition—so no child
              is left behind due to poverty.
            </p>
            <div className="hero-actions hero-animate">
              <button className="btn btn-donate" onClick={onOpenDonate}>
                <Heart size={17} fill="currentColor" /> Donate Now
              </button>
              <Link to="/our-story" className="btn btn-outline">
                Read Our Story <ArrowRight size={17} />
              </Link>
            </div>
            <div className="trust-badges hero-animate">
              <span>• 80G Tax Exemption</span>
              <span>• CSR-1 Registered</span>
              <span>• NITI Aayog Darpan Verified</span>
            </div>
          </div>

          <div className="hero-visual hero-animate">
            <div className="hero-image-card">
              <img
                src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1000&q=85"
                alt="Smiling school children in rural India"
              />
            </div>
            <div className="hero-floating-card">
              <div style={{ fontWeight: 700, color: 'var(--brand-blue)', fontSize: '0.95rem' }}>
                Smile for Life Mission
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                Free cleft lip & palate surgeries, pre-op nutrition, and speech care for children.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="impact-band">
        <div className="container impact-grid">
          {IMPACT_STATS.map((item) => (
            <div key={item.label}>
              <div
                className="impact-num counter-value"
                data-target={item.value}
                data-suffix={item.suffix}
              >
                0
              </div>
              <div className="impact-label">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad programs-section">
        <div className="container">
          <div style={{ maxWidth: 650, marginBottom: 44 }}>
            <span className="eyebrow">Our Fields of Work</span>
            <h2 style={{ fontSize: '2.25rem', marginBottom: 12 }}>
              Where Healthcare Meets Foundational Education
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Inspired by holistic child-welfare frameworks, we address both immediate surgical
              needs and long-term educational access.
            </p>
          </div>

          <div className="grid-3">
            {FOCUS_AREAS.map((area) => (
              <article key={area.id} className="card program-card" style={{ padding: 0, overflow: 'hidden' }}>
                <img
                  src={area.image}
                  alt={area.title}
                  style={{ width: '100%', height: 215, objectFit: 'cover' }}
                />
                <div style={{ padding: 26 }}>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: 'var(--brand-green)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {area.tag}
                  </span>
                  <h3 style={{ fontSize: '1.35rem', margin: '8px 0 10px' }}>{area.title}</h3>
                  <p style={{ fontSize: '0.93rem', color: 'var(--text-secondary)', marginBottom: 18 }}>
                    {area.summary}
                  </p>
                  <div
                    style={{
                      paddingTop: 14,
                      borderTop: '1px solid var(--border-subtle)',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      color: 'var(--brand-blue)',
                    }}
                  >
                    {area.metric}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--bg-tint)', padding: '76px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 620, margin: '0 auto 44px' }}>
            <span className="eyebrow">Join the Movement</span>
            <h2 style={{ fontSize: '2.15rem', marginBottom: 10 }}>
              Three Ways You Can Build Lasting Change
            </h2>
          </div>

          <div className="grid-3">
            <div className="card">
              <Users size={30} color="var(--brand-blue)" style={{ marginBottom: 14 }} />
              <h3 style={{ marginBottom: 8 }}>Volunteer on Ground</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: 18 }}>
                Join medical screening camps, teach at rural centers, or lend professional skills.
              </p>
              <Link to="/get-involved?tab=volunteer" style={{ fontWeight: 700, color: 'var(--brand-blue)' }}>
                Apply as Volunteer →
              </Link>
            </div>

            <div className="card">
              <Stethoscope size={30} color="var(--brand-green)" style={{ marginBottom: 14 }} />
              <h3 style={{ marginBottom: 8 }}>CSR Partnerships</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: 18 }}>
                Partner under CSR-1 for audited surgical missions, school infrastructure, and nutrition.
              </p>
              <Link to="/get-involved?tab=csr" style={{ fontWeight: 700, color: 'var(--brand-green)' }}>
                Partner With Us →
              </Link>
            </div>

            <div className="card">
              <BookOpen size={30} color="var(--brand-amber-hover)" style={{ marginBottom: 14 }} />
              <h3 style={{ marginBottom: 8 }}>Sponsor / Open a Center</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', marginBottom: 18 }}>
                Collaborate to launch a community learning or screening center in your district.
              </p>
              <Link to="/get-involved?tab=center" style={{ fontWeight: 700, color: 'var(--brand-amber-hover)' }}>
                Propose a Center →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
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
              <span className="eyebrow">Voices From the Field</span>
              <h2 style={{ fontSize: '2.15rem' }}>Stories of Resilience & Hope</h2>
            </div>
            <Link to="/blog" className="btn btn-outline">
              View All Articles
            </Link>
          </div>

          <div className="grid-3">
            {BLOG_POSTS.map((post) => (
              <article key={post.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <img
                  src={post.image}
                  alt={post.title}
                  style={{ width: '100%', height: 195, objectFit: 'cover' }}
                />
                <div style={{ padding: 24 }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--brand-green)', fontWeight: 700 }}>
                    {post.category} • {post.date}
                  </span>
                  <h3 style={{ fontSize: '1.2rem', margin: '8px 0 10px' }}>{post.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
                    {post.excerpt}
                  </p>
                  <Link to="/blog" style={{ fontWeight: 700, color: 'var(--brand-blue)', fontSize: '0.9rem' }}>
                    Read Story →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
