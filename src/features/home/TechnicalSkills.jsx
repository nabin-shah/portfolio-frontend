import { motion } from 'framer-motion';
import { Code2, BrainCircuit, Layout } from 'lucide-react';
import './TechnicalSkills.css';

const SKILL_CATEGORIES = [
  {
    id: 'backend',
    title: 'Software & Backend Engineering',
    Icon: Code2,
    glowColor: 'blue',
    description: 'Reliable application logic, clear APIs, and well-structured data.',
    skills: [
      'Java 17+',
      'Spring Boot 3',
      'RESTful APIs',
      'Hibernate / JPA',
      'Multithreading',
      'Socket Programming',
      'PostgreSQL / MySQL',
      'Docker & Linux'
    ]
  },
  {
    id: 'machine-learning',
    title: 'AI & Machine Learning',
    Icon: BrainCircuit,
    glowColor: 'green',
    description: 'Learning systems through hands-on AI projects and master’s studies.',
    skills: [
      'Python',
      'PyTorch',
      'Reinforcement Learning',
      'Actor-Critic Methods',
      'CUDA-accelerated Training',
      'AI Simulations'
    ]
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    Icon: Layout,
    glowColor: 'purple',
    description: 'Responsive applications that make complex functionality easy to use.',
    skills: [
      'React.js (v19)',
      'Vite',
      'Framer Motion',
      'Tailwind CSS',
      'Vanilla JavaScript (ES6+)',
      'Responsive UI/UX'
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function TechnicalSkills() {
  return (
    <section className="tech-skills" aria-label="Technical Skills and Technologies">
      <motion.div
        className="tech-skills__header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="tech-skills__eyebrow">04 / HOW I BUILD</span>
        <h2 className="tech-skills__heading">Software, with intelligence.</h2>
        <p className="tech-skills__subheading">
          Full-stack development at the core. Machine learning and AI as the next frontier.
        </p>
      </motion.div>

      <motion.div
        className="tech-skills__grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        {SKILL_CATEGORIES.map((category) => (
          <motion.article
            key={category.id}
            className={`tech-skills__card tech-skills__card--${category.glowColor}`}
            variants={itemVariants}
          >
            <div className="tech-skills__card-top">
              <div className={`tech-skills__icon-wrap tech-skills__icon-wrap--${category.glowColor}`}>
                <category.Icon size={24} strokeWidth={1.8} />
              </div>
              <h3 className="tech-skills__title">{category.title}</h3>
              <p className="tech-skills__desc">{category.description}</p>
            </div>

            <ul className="tech-skills__list">
              {category.skills.map((skill) => (
                <li key={skill} className="tech-skills__list-item">
                  <span className={`tech-skills__bullet tech-skills__bullet--${category.glowColor}`} aria-hidden="true" />
                  {skill}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>

      <motion.div
        className="tech-skills__footer"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <p className="tech-skills__footer-text">
          Want to see the code? Explore my open-source work on{' '}
          <a href="https://github.com/nabin-shah" target="_blank" rel="noopener noreferrer" className="tech-skills__link">GitHub</a>
          {' '}or connect with me on{' '}
          <a href="https://www.linkedin.com/in/nabin-shah-341304174/" target="_blank" rel="noopener noreferrer" className="tech-skills__link">LinkedIn</a>.
        </p>
      </motion.div>
    </section>
  );
}

export default TechnicalSkills;
