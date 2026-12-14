import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, X, ChevronDown, ShieldCheck } from 'lucide-react';

export default function Navbar({ onOpenDonate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span>
            <ShieldCheck size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            Registered NGO • 12A, 80G Tax Exempt & CSR-1 Compliant
          </span>
          <span>Helpline: +91 98540 12345 | reza@ebmafoundation.org</span>
        </div>
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" onClick={closeMenu}>
            <img src="/logo.webp" alt="EBMA Foundation Logo" />
          </Link>

          <button
            className="mobile-toggle"
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          <nav>
            <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
              <li>
                <NavLink to="/" end className="nav-link" onClick={closeMenu}>
                  Home
                </NavLink>
              </li>

              <li className="nav-dropdown">
                <NavLink to="/about" className="nav-link" onClick={closeMenu}>
                  About Us <ChevronDown size={14} style={{ verticalAlign: 'middle' }} />
                </NavLink>
                <div className="dropdown-menu">
                  <Link to="/about" className="dropdown-item" onClick={closeMenu}>
                    Who We Are & Leadership
                  </Link>
                  <Link to="/our-story" className="dropdown-item" onClick={closeMenu}>
                    Our Story & Journey
                  </Link>
                </div>
              </li>

              <li>
                <NavLink to="/our-story" className="nav-link" onClick={closeMenu}>
                  Our Story
                </NavLink>
              </li>

              <li>
                <NavLink to="/resources" className="nav-link" onClick={closeMenu}>
                  Resources
                </NavLink>
              </li>

              <li>
                <NavLink to="/blog" className="nav-link" onClick={closeMenu}>
                  Blog
                </NavLink>
              </li>

              <li>
                <NavLink to="/get-involved" className="nav-link" onClick={closeMenu}>
                  Get Involved
                </NavLink>
              </li>

              <li>
                <NavLink to="/contact" className="nav-link" onClick={closeMenu}>
                  Contact
                </NavLink>
              </li>

              <li>
                <button
                  type="button"
                  className="btn btn-donate"
                  onClick={() => {
                    closeMenu();
                    onOpenDonate();
                  }}
                >
                  <Heart size={16} fill="currentColor" />
                  Donate Now
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
