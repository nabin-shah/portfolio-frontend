import './ProjectCard.css';

/**
 * ProjectCard — Presentational component for a single project.
 *
 * Expects a `project` prop with the shape:
 *   { id, title, bulletPoints, techStack, githubUrl, liveDemoUrl }
 *
 * techStack can be a comma-separated string or an array; both are handled.
 */
function ProjectCard({ project }) {
  const { title, bulletPoints, techStack, githubUrl, liveDemoUrl } = project;

  // Normalize techStack into an array of trimmed, non-empty strings
  const tags = Array.isArray(techStack)
    ? techStack
    : (techStack || '')
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean);

  // Normalize bullet points
  const bullets = Array.isArray(bulletPoints) ? bulletPoints : [];

  return (
    <article className="project-card">
      {/* Decorative accent line */}
      <div className="project-card__accent" aria-hidden="true" />

      <h3 className="project-card__title">{title}</h3>

      {bullets.length > 0 && (
        <ul className="project-card__bullets">
          {bullets.map((bullet, idx) => (
            <li key={idx} className="project-card__bullet">
              {bullet}
            </li>
          ))}
        </ul>
      )}

      {tags.length > 0 && (
        <ul className="project-card__tags" aria-label="Tech stack">
          {tags.map((tag) => (
            <li key={tag} className="project-card__tag">
              {tag}
            </li>
          ))}
        </ul>
      )}

      <div className="project-card__links">
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__link project-card__link--github"
            aria-label={`View ${title} on GitHub`}
          >
            {/* GitHub icon (inline SVG for zero-dependency rendering) */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.27-.01-1.17-.02-2.13-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11.04 11.04 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.7.42.36.79 1.06.79 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
            </svg>
            GitHub
          </a>
        )}
        {liveDemoUrl && (
          <a
            href={liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__link project-card__link--demo"
            aria-label={`View live demo of ${title}`}
          >
            {/* External-link icon */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
