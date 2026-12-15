import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <strong>Inclusive Pathways</strong> — Accessible Graphic Design Learning
          <p className="muted" style={{ margin: '0.25rem 0 0', fontSize: '0.9rem' }}>
            100% local in your browser. Zero tracking, zero accounts required.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="flex-row">
          <Link to="/course">Course</Link>
          <Link to="/editor">Poster Editor</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/settings">Accessibility Settings</Link>
          <Link to="/onboarding">Onboarding</Link>
        </nav>
      </div>
    </footer>
  );
}
