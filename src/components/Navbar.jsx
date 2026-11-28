import { NavLink, Link } from 'react-router-dom';
import { ArrowUpRight, Sun, Moon } from 'lucide-react';
import './Navbar.css';

const NAV_ITEMS = [
  { to: '/', label: 'Overview' },
  { to: '/projects', label: 'Projects' },
  { to: '/photography', label: 'Photography' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ theme, onToggleTheme, showThemeToggle = true }) {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="Nabin Shah home">
          <span className="navbar__monogram">ns<span>.</span></span>
          <span className="navbar__tagline">Software · AI · ML</span>
        </Link>
        <nav className="navbar__links" aria-label="Main navigation">
          {NAV_ITEMS.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'}
              className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="navbar__actions">
          <Link to="/contact" className="navbar__cta">Let’s talk <ArrowUpRight size={16} /></Link>
          {showThemeToggle && (
            <button type="button" className="navbar__theme-toggle" onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
              <Sun size={19} strokeWidth={1.6} className={`navbar__theme-icon ${theme === 'dark' ? 'navbar__theme-icon--visible' : ''}`} aria-hidden="true" />
              <Moon size={18} strokeWidth={1.6} className={`navbar__theme-icon ${theme === 'light' ? 'navbar__theme-icon--visible' : ''}`} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
