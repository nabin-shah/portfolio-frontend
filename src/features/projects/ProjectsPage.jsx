import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { getProjects } from '../../services/api';
import ProjectCard from './ProjectCard';
import './ProjectsPage.css';

/**
 * ProjectsPage — Standalone /projects archive.
 *
 * Full project grid with a sticky glassmorphic search bar
 * that filters projects by tech stack tags in real time.
 */

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await getProjects();
        if (!cancelled) { setProjects(data); setError(null); }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  /* Filter projects by tech stack tags (case-insensitive) */
  const filtered = useMemo(() => {
    if (!query.trim()) return projects;
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const stack = Array.isArray(p.techStack) ? p.techStack.join(',') : (p.techStack || '');
      return (
        stack.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q)
      );
    });
  }, [projects, query]);

  return (
    <section className="projects-page" aria-label="All projects">
      {/* Header */}
      <motion.div
        className="projects-page__header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="eyebrow">THE PROJECT ARCHIVE</p>
        <h1 className="projects-page__title">A few things I’ve built.</h1>
        <p className="projects-page__subtitle">
          Full-stack applications, backend systems, and experiments in AI and machine learning.
          Explore the code, the decisions, and the ideas behind my work.
        </p>
      </motion.div>

      {/* Search bar */}
      <div className="projects-page__search-wrap">
        <div className="projects-page__search">
          <Search size={18} strokeWidth={1.8} className="projects-page__search-icon" />
          <input
            type="text"
            className="projects-page__search-input"
            placeholder="Filter by tech stack — Java, React, Python…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter projects by technology"
          />
          {query && (
            <button
              className="projects-page__search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={16} strokeWidth={2} />
            </button>
          )}
        </div>
        {query && (
          <p className="projects-page__result-count" role="status">
            {filtered.length} project{filtered.length !== 1 ? 's' : ''} found
          </p>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="projects-page__grid">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="project-card project-card--skeleton" aria-hidden="true">
              <div className="skeleton-line skeleton-line--title" />
              <div className="skeleton-line skeleton-line--text" />
              <div className="skeleton-line skeleton-line--text skeleton-line--short" />
              <div className="skeleton-line skeleton-line--tags" />
            </div>
          ))}
        </div>
      )}

      {/* Error */}
      {error && !loading && (
        <div className="projects-page__error" role="alert">
          <p>Unable to load projects. {error}</p>
        </div>
      )}

      {/* Grid */}
      {!loading && !error && (
        <div className="projects-page__grid">
          {filtered.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <p className="projects-page__empty">
              No projects match &ldquo;{query}&rdquo;. Try a different keyword.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

export default ProjectsPage;
