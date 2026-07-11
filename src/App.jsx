import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './features/home/Hero';
import BentoGrid from './features/home/BentoGrid';
import ExperienceSection from './features/home/ExperienceSection';
import FeaturedProjects from './features/home/FeaturedProjects';
import ContactForm from './features/contact/ContactForm';
import ProjectsPage from './features/projects/ProjectsPage';
import ContactPage from './features/contact/ContactPage';
import './App.css';

/**
 * App — Master layout with react-router-dom routing.
 *
 * Routes:
 *   /          → Landing (Hero + Bento + Experience + FeaturedProjects + Contact teaser)
 *   /projects  → Full archive with search
 *   /contact   → Standalone contact page with details + form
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
                <BentoGrid />
                <hr className="divider app__divider" />
                <ExperienceSection />
                <hr className="divider app__divider" />
                <FeaturedProjects />
                <hr className="divider app__divider" />
                <section id="contact">
                  <ContactForm />
                </section>
              </>
            }
          />

          {/* Standalone archive page with search filtering */}
          <Route path="/projects" element={<ProjectsPage />} />

          {/* Standalone contact page with details + form */}
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
