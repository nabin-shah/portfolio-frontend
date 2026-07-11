import { useState, useEffect } from 'react';
import { getProjects } from '../../services/api';
import ProjectCard from './ProjectCard';
import './ProjectList.css';

/**
 * ProjectList — Fetches and renders all projects in a responsive grid.
 *
 * Handles three UI states:
 *   1. Loading — a pulsing skeleton placeholder
 *   2. Error   — a friendly message when the backend is unreachable
 *   3. Data    — the responsive card grid
 */
function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false; // prevent state updates on unmounted component

    async function fetchProjects() {
      try {
        const data = await getProjects();
        if (!cancelled) {
          setProjects(data);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Could not connect to the server.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchProjects();

    return () => {
      cancelled = true;
    };
  }, []);

  // ── Loading skeleton ──────────────────────────
  if (loading) {
    return (
      <section className="project-list" aria-label="Projects">
        <h2 className="project-list__heading">Projects</h2>
        <div className="project-list__grid">
          {[1, 2, 3].map((n) => (
            <div key={n} className="project-card project-card--skeleton" aria-hidden="true">
              <div className="skeleton-line skeleton-line--title" />
              <div className="skeleton-line skeleton-line--text" />
              <div className="skeleton-line skeleton-line--text skeleton-line--short" />
              <div className="skeleton-line skeleton-line--tags" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  // ── Error state ───────────────────────────────
  if (error) {
    return (
      <section className="project-list" aria-label="Projects">
        <h2 className="project-list__heading">Projects</h2>
        <div className="project-list__error" role="alert">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <p className="project-list__error-title">Unable to load projects</p>
          <p className="project-list__error-detail">{error}</p>
        </div>
      </section>
    );
  }

  // ── Empty state ───────────────────────────────
  if (projects.length === 0) {
    return (
      <section className="project-list" aria-label="Projects">
        <h2 className="project-list__heading">Projects</h2>
        <p className="project-list__empty">No projects to display yet.</p>
      </section>
    );
  }

  // ── Data state ────────────────────────────────
  return (
    <section className="project-list" aria-label="Projects">
      <h2 className="project-list__heading">Projects</h2>
      <div className="project-list__grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default ProjectList;
