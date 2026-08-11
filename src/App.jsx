import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './features/home/Hero';
import TechStackTicker from './features/home/TechStackTicker';
import ExperienceSection from './features/home/ExperienceSection';
import BentoGrid from './features/home/BentoGrid';
import FeaturedProjects from './features/home/FeaturedProjects';
import CertificateSection from './features/home/CertificateSection';
import TechnicalSkills from './features/home/TechnicalSkills';
import ContactForm from './features/contact/ContactForm';
import ProjectsPage from './features/projects/ProjectsPage';
import ContactPage from './features/contact/ContactPage';
import PhotographyPage from './features/photography/PhotographyPage';
import AdminLogin from './features/admin/AdminLogin';
import AdminDashboard from './features/admin/AdminDashboard';
import './App.css';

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
  return (
    <div className="app">
      <Navbar />

      <main className="app__main">
        <Routes>
          {/* Landing page — full cinematic overview */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <hr className="divider app__divider" />
                <TechStackTicker />
                <hr className="divider app__divider" />
                <ExperienceSection />
                <hr className="divider app__divider" />
                <BentoGrid />
                <hr className="divider app__divider" />
                <FeaturedProjects />
                <hr className="divider app__divider" />
                <CertificateSection />
                <hr className="divider app__divider" />
                <TechnicalSkills />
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
  );
}

export default App;
