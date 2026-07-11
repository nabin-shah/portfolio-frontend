import './Footer.css';

/**
 * Footer — Sleek site-wide footer.
 * Displays engineering credit line and current year.
 */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__credit">
          Engineered from scratch with{' '}
          <span className="footer__tech">Java Spring Boot 3</span>,{' '}
          <span className="footer__tech">PostgreSQL</span>, and{' '}
          <span className="footer__tech">React 19</span>{' '}
          by <span className="footer__author">Nabin Shah</span>.
        </p>
        <p className="footer__copy">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
