import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './features/home/Hero';
import TechStackTicker from './features/home/TechStackTicker';
import ExperienceSection from './features/home/ExperienceSection';
import BentoGrid from './features/home/BentoGrid';
import FeaturedProjects from './features/home/FeaturedProjects';
import CertificateSection from './features/home/CertificateSection';
import TechnicalSkills from './features/home/TechnicalSkills';
import ProjectsPage from './features/projects/ProjectsPage';
import ContactPage from './features/contact/ContactPage';
import PhotographyPage from './features/photography/PhotographyPage';
import AdminLogin from './features/admin/AdminLogin';
import AdminDashboard from './features/admin/AdminDashboard';
import './App.css';
import useTheme from './useTheme';

/**
 * App — Master layout with react-router-dom routing.
 *
 * Routes:
 *   /          → Landing (Hero + Ticker + Experience + Bento + FeaturedProjects + Contact teaser)
 *   /projects  → Full archive with search
 *   /photography → Visual gallery layout
 *   /contact   → Standalone contact page with details + form
 *   /admin     → Secure admin login
 *   /admin/dashboard → Secure admin messages viewer
 *
 * Persistent elements: Navbar (top), Footer (bottom).
 */
function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  const { theme, toggleTheme } = useTheme(isAdmin);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
    <div className={`app ${isAdmin ? 'app--admin' : 'app--public'}`} data-theme={isAdmin ? 'dark' : theme}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar theme={theme} onToggleTheme={toggleTheme} showThemeToggle={!isAdmin} />

      <main className="app__main" id="main-content" tabIndex={-1}>
        <Routes>
          {/* Landing page — full cinematic overview */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <TechStackTicker />
                <FeaturedProjects />
                <ExperienceSection />
                <BentoGrid />
                <TechnicalSkills />
                <CertificateSection />
              </>
            }
          />

          {/* Standalone archive page with search filtering */}
          <Route path="/projects" element={<ProjectsPage />} />

          {/* Standalone photography gallery */}
          <Route path="/photography" element={<PhotographyPage />} />

          {/* Standalone contact page with details + form */}
          <Route path="/contact" element={<ContactPage />} />

          {/* Admin Area */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </main>

      <Footer />
    </div>
    </MotionConfig>
  );
}

export default App;
