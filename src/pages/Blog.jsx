import React, { useState } from 'react';
import { Calendar, Clock, User, X } from 'lucide-react';
import { BLOG_POSTS } from '../data/siteData';

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);

  const categories = ['All', 'Field Stories', 'Education', 'Partnerships'];

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow" style={{ background: 'rgba(255,255,255,0.12)', color: '#fbbf24' }}>
            Journal & Field Notes
          </span>
          <h1>Stories of Change, Impact & Community Voices</h1>
          <p>
            Dispatches from our cleft surgical camps, rural classrooms, and community health
            workers across India.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="tab-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`tab-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid-3">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="card"
                style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  style={{ width: '100%', height: 210, objectFit: 'cover' }}
                />
                <div style={{ padding: 26, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div
                    style={{
                      display: 'flex',
                      gap: 14,
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)',
                      marginBottom: 10,
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Calendar size={13} /> {post.date}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={13} /> {post.readTime}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.25rem', marginBottom: 10 }}>{post.title}</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: 20 }}>
                    {post.excerpt}
                  </p>

                  <div style={{ marginTop: 'auto' }}>
                    <button
                      className="btn btn-outline"
                      style={{ width: '100%' }}
                      onClick={() => setActivePost(post)}
                    >
                      Read Full Article
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activePost && (
        <div className="modal-backdrop" onClick={() => setActivePost(null)}>
          <div
            className="modal-box"
            style={{ maxWidth: 680 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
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

            <img
              src={activePost.image}
              alt={activePost.title}
              style={{
                width: '100%',
                height: 250,
                objectFit: 'cover',
                borderRadius: 12,
                marginBottom: 18,
              }}
            />
            <span className="eyebrow">{activePost.category}</span>
            <h2 style={{ fontSize: '1.75rem', marginBottom: 10 }}>{activePost.title}</h2>
            <div
              style={{
                display: 'flex',
                gap: 16,
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                marginBottom: 18,
              }}
            >
              <span>
                <User size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                {activePost.author}
              </span>
              <span>{activePost.date}</span>
            </div>
            <p style={{ color: 'var(--text-primary)', lineHeight: 1.75, marginBottom: 14 }}>
              {activePost.excerpt}
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>{activePost.content}</p>
          </div>
        </div>
      )}
    </div>
  );
}
