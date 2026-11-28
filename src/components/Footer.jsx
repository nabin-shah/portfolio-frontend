import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, GitBranch, ArrowUp } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="footer">
      {!pathname.startsWith('/admin') && pathname !== '/contact' && (
        <div className="footer__invitation">
          <div><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2>Good things start<br />with a <em>conversation.</em></h2></div>
          <Link to="/contact" className="footer__contact">Let’s build something <ArrowUpRight size={20} /></Link>
        </div>
      )}
      <div className="footer__inner">
        <div><Link className="footer__author" to="/">Nabin Shah<span>.</span></Link><p className="footer__credit">Made with curiosity. Self-hosted with care.</p></div>
        <div className="footer__socials">
          <a href="https://github.com/nabin-shah" target="_blank" rel="noopener noreferrer" aria-label="Nabin on GitHub"><GitBranch size={17} /></a>
          <a href="https://www.linkedin.com/in/nabin-shah-341304174/" target="_blank" rel="noopener noreferrer" aria-label="Nabin on LinkedIn"><span aria-hidden="true" style={{ fontWeight: 700 }}>in</span></a>
          <button onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })} aria-label="Back to top"><ArrowUp size={17} /></button>
        </div>
        <p className="footer__copy">© {new Date().getFullYear()} Nabin Shah</p>
      </div>
    </footer>
  );
}
