import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, GitBranch, ExternalLink } from 'lucide-react';
import { getProjects } from '../../services/api';
import './FeaturedProjects.css';

/**
 * FeaturedProjects — Landing page preview of top 2 projects.
 *
 * Large cinematic display cards with scroll-triggered animation,
 * plus a CTA button routing to the full /projects archive.
 */

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function FeaturedProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await getProjects();
        if (!cancelled) setProjects(data.slice(0, 2));
      } catch {
        /* fallback already handled in api.js */
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  if (loading) return null; // hero is above; no need for skeleton here

  return (
    <section className="featured" aria-label="Featured projects">
      <motion.div
        className="featured__header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="featured__eyebrow">Showcase</span>
        <h2 className="featured__heading">Featured Engineering</h2>
        <p className="featured__subheading">
          Selected projects demonstrating full-stack capability and systems thinking.
        </p>
      </motion.div>

      <div className="featured__grid">
        {projects.map((project, index) => {
          const tags = Array.isArray(project.techStack)
            ? project.techStack
            : (project.techStack || '').split(',').map((t) => t.trim()).filter(Boolean);

          return (
            <motion.article
              key={project.id}
              className={`featured__card ${index === 0 ? 'featured__card--highlight' : ''}`}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
            >
              {/* Accent top bar */}
              <div className="featured__card-accent" aria-hidden="true" />

              {/* Number badge */}
              <span className="featured__number">
                {String(project.id).padStart(2, '0')}
              </span>

              <h3 className="featured__card-title">{project.title}</h3>
              
              {Array.isArray(project.bulletPoints) && project.bulletPoints.length > 0 && (
                <ul className="featured__card-bullets">
                  {project.bulletPoints.map((bullet, idx) => (
                    <li key={idx} className="featured__card-bullet">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {tags.length > 0 && (
                <ul className="featured__tags">
                  {tags.map((tag) => (
                    <li key={tag} className="featured__tag">{tag}</li>
                  ))}
                </ul>
              )}

              <div className="featured__card-links">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="featured__link featured__link--github"
                  >
                    <GitBranch size={16} strokeWidth={1.8} />
                    Source Code
                  </a>
                )}
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="featured__link featured__link--demo"
                  >
                    <ExternalLink size={16} strokeWidth={1.8} />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* CTA to full archive */}
      <motion.div
        className="featured__cta-wrap"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Link to="/projects" className="featured__cta">
          Explore All Projects in Archive
          <ArrowRight size={18} strokeWidth={2} />
        </Link>
      </motion.div>
    </section>
  );
}

export default FeaturedProjects;
