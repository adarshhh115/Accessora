import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/course', label: 'Course' },
  { to: '/editor', label: 'Poster Editor' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/settings', label: 'Settings' },
];

export function Navbar({ onOpenHelp }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand-link" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            IP
          </span>
          <span>Inclusive Pathways</span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav-menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? 'Close menu' : 'Menu'}
        </button>

        <nav
          id="primary-nav-menu"
          aria-label="Primary navigation"
          className={`nav-menu ${menuOpen ? 'is-open' : ''}`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              location.pathname === item.to ||
              (item.to === '/course' && location.pathname.startsWith('/course/'));
            return (
              <Link
                key={item.to}
                to={item.to}
                className="nav-link"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setMenuOpen(false);
              onOpenHelp?.();
            }}
            aria-label="Keyboard shortcuts help"
          >
            Shortcuts (?)
          </button>
        </nav>
      </div>
    </header>
  );
}
