import { motion } from 'framer-motion';
import {
  GraduationCap,
  Server,
  Terminal,
  Code,
} from 'lucide-react';
import './BentoGrid.css';

/**
 * BentoGrid — Apple-style asymmetric card grid.
 *
 * Showcases academic foundation, certifications, and technical skills.
 * Each card uses framer-motion `whileInView` for scroll-triggered reveal.
 */

const CARDS = [
  {
    id: 'academic-german',
    span: 'medium',
    glowColor: 'blue',
    Icon: GraduationCap,
    title: 'B.Sc. Infotronic Systems Engineering',
    subtitle: 'Hochschule Rhein-Waal (Graduating Feb 2027) · Expected Grade: 1.6 – 1.8',
    content:
      'Bridging software engineering and embedded systems architecture through a multidisciplinary curriculum spanning computer science, electronics, and mechatronics.',
    highlight: null,
  },
  {
    id: 'academic-usa',
    span: 'medium',
    glowColor: 'gold',
    Icon: GraduationCap,
    title: 'B.Sc. Computer Information Systems',
    subtitle: 'Ferris State University, USA (Exchange Jan – Jun 2024)',
    content:
      'Mastered Advanced Java Programming, Database Systems, and Linux Operating Systems.',
    highlight:
      'Achieved a flawless 4.0 GPA (1.0 German equivalent), demonstrating academic excellence in an international setting.',
  },
  /*
  {
    id: 'backend',
    span: 'medium',
    glowColor: 'blue',
    Icon: Server,
    title: 'Java & Spring Boot Ecosystem',
    subtitle: null,
    content:
      'Advanced Java 17+, Spring Boot 3, RESTful API architecture, Object-Oriented Programming, multithreading, socket programming, and Hibernate / JPA for enterprise-grade persistence layers.',
    highlight: null,
  },
  {
    id: 'systems',
    span: 'medium',
    glowColor: 'green',
    Icon: Terminal,
    title: 'Linux, IoT & DevOps',
    subtitle: null,
    content:
      'Linux server administration, Docker containerisation, MySQL / PostgreSQL, Cloudflare Tunnels, and hardware interfacing with Arduino, ESP32, and MQTT protocols for real-time telemetry.',
    highlight: null,
  },
  {
    id: 'frontend',
    span: 'wide',
    glowColor: 'purple',
    Icon: Code,
    title: 'Modern Frontend Engineering',
    subtitle: null,
    content:
      'React.js (v19), Vite, modern ES6+ JavaScript, Tailwind CSS, HTML5 / CSS3, and responsive UI/UX design — delivering end-to-end full-cycle software solutions from database schema to pixel-perfect browser rendering.',
    highlight: null,
  },
  */
];

/* Per-card animation variant */
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function BentoGrid() {
  return (
    <section className="bento" aria-label="Skills and qualifications">
      <motion.div
        className="bento__header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="bento__eyebrow">Foundation</span>
        <h2 className="bento__heading">Academic & Technical Arsenal</h2>
        <p className="bento__subheading">
          A multidisciplinary engineering foundation paired with
          industry-recognized certifications.
        </p>
      </motion.div>

      {/* Timeline Layout */}
      <div className="bento__timeline">
        {/* Vertical connector line */}
        <div className="bento__line" aria-hidden="true" />

        {CARDS.map(({ id, span, glowColor, Icon, title, subtitle, content, highlight }) => (
          <motion.article
            key={id}
            className="bento__card"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {/* Timeline dot */}
            <div className={`bento__dot bento__dot--${glowColor}`} aria-hidden="true">
              <span className="bento__dot-ping" />
            </div>

            {/* Card Body */}
            <div className="bento__card-body">
              {/* Icon with colored glow */}
              <div className={`bento__icon-wrap bento__icon-wrap--${glowColor}`}>
                <Icon size={22} strokeWidth={1.6} />
              </div>

              <div className="bento__meta">
                <h3 className="bento__card-title">{title}</h3>
                {subtitle && (
                  <p className="bento__card-subtitle">{subtitle}</p>
                )}
              </div>

              <p className="bento__card-content">{content}</p>

              {highlight && (
                <p className="bento__card-highlight">
                  <span className="bento__highlight-marker" aria-hidden="true">★</span>
                  {highlight}
                </p>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default BentoGrid;
