import LiveDemoPreview from '../../components/LiveDemoPreview';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, GitBranch, Code2, Database, Server, BrainCircuit } from 'lucide-react';
import { getProjects } from '../../services/api';
import './FeaturedProjects.css';

/**
 * FeaturedProjects — Landing page preview of the top 3 projects.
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

function isMachineLearning(project) {
  return /machine learning|reinforcement learning|pytorch|tensorflow|\bai\b/i.test(
    `${project.title} ${Array.isArray(project.techStack) ? project.techStack.join(' ') : project.techStack || ''}`
  );
}

function FeaturedProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await getProjects();
        if (!cancelled) {
          // First project, an AI/ML example, then the next project with a live demo (3 in total).
          const picked = [data[0]].filter(Boolean);
          const mlProject = data.find((project) => !picked.includes(project) && isMachineLearning(project));
          if (mlProject) picked.push(mlProject);
          const rest = data.filter((project) => !picked.includes(project));
          const ordered = [...rest.filter((project) => project.liveDemoUrl), ...rest.filter((project) => !project.liveDemoUrl)];
          setProjects([...picked, ...ordered].slice(0, 3));
        }
      } catch {
        /* fallback already handled in api.js */
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  return (
    <section className="featured" id="selected-work" aria-label="Featured projects">
      <motion.div
        className="featured__header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="featured__eyebrow">01 / SELECTED WORK</span>
        <h2 className="featured__heading">Software & AI projects.</h2>
        <p className="featured__subheading">
          Full-stack applications and hands-on experiments in machine learning.
        </p>
      </motion.div>

      {loading && <p className="featured__loading" role="status">Loading selected work…</p>}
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
              <div className="featured__card-accent" aria-hidden="true">
                <div className="featured__illustration"><span><Code2 size={28} strokeWidth={1.2} /></span><i /><span>{isMachineLearning(project) ? <BrainCircuit size={28} strokeWidth={1.2} /> : <Server size={28} strokeWidth={1.2} />}</span><i /><span><Database size={28} strokeWidth={1.2} /></span></div>
              </div>

              {/* Number badge */}
              <span className="featured__number">
                {String(index + 1).padStart(2, '0')} / {isMachineLearning(project) ? 'MACHINE LEARNING' : 'SOFTWARE ENGINEERING'}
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
                <LiveDemoPreview url={project.liveDemoUrl} title={project.title} className="featured__link featured__link--demo" />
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
          Explore all projects
          <ArrowRight size={18} strokeWidth={2} />
        </Link>
      </motion.div>
    </section>
  );
}

export default FeaturedProjects;
