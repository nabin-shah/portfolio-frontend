import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, Mail, LayoutDashboard, Camera } from 'lucide-react';
import './Navbar.css';

/**
 * Navbar — Floating glassmorphic pill navigation.
 *
 * Inspired by Apple's MacBook Pro page navigation:
 * sticky, centered, translucent, with smooth hover transitions.
 * Uses react-router-dom NavLink for active-state highlighting.
 */

const NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/projects', label: 'All Projects', icon: Briefcase },
  { to: '/photography', label: 'Photography', icon: Camera },
  { to: '/contact', label: 'Contact', icon: Mail },
];

function Navbar() {
  const location = useLocation();

  return (
    <motion.header
      className="navbar"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <nav className="navbar__pill" aria-label="Main navigation">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            {/* Active indicator dot */}
            {location.pathname === to ||
            (to === '/' && location.pathname === '/') ? (
              <motion.span
                className="navbar__active-indicator"
                layoutId="nav-active"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            ) : null}

            <Icon size={16} strokeWidth={1.8} className="navbar__icon" />
            <span className="navbar__label">{label}</span>
          </NavLink>
        ))}
      </nav>
    </motion.header>
  );
}

export default Navbar;
