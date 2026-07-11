import { motion } from 'framer-motion';
import { Award, CheckCircle2 } from 'lucide-react';
import './CertificateSection.css';

const CERTIFICATES = [
  {
    id: 'cert-react-spring',
    title: 'Building Full-Stack Apps with React and Spring',
    issuer: 'LinkedIn Learning',
    date: '2025',
    skills: 'Full-Stack Architecture, RESTful API Integration, React.js, Spring Boot',
    url: 'https://www.linkedin.com/learning/certificates/db38b1f1c7316316c7aba05266280c374c903b4ec66d31f2555e98f1f95e87a7',
    glowColor: 'blue',
  },
  {
    id: 'cert-spring-boot',
    title: 'Spring Boot 3 Essential Training',
    issuer: 'LinkedIn Learning',
    date: '2025',
    skills: 'Java 17+, Dependency Injection, JPA/Hibernate, Spring Web',
    url: 'https://www.linkedin.com/learning/certificates/170164b0a1ee44cadfae9a8ba7d418d86c3d397f6583efb097b3da268bacfbdb',
    glowColor: 'green',
  },
  {
    id: 'cert-devops',
    title: 'DevOps Foundations',
    issuer: 'LinkedIn Learning',
    date: '2025',
    skills: 'Continuous Integration/Continuous Deployment (CI/CD), Infrastructure, Containerization',
    url: 'https://www.linkedin.com/learning/certificates/d733496832f2d34c544b9cdec05261ce8884fb9e60aef9149eb62e79ec14846b',
    glowColor: 'purple',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function CertificateSection() {
  return (
    <section className="certificates" aria-label="Industry Certifications & Credentials">
      <motion.div
        className="certificates__header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="certificates__eyebrow">Credentials</span>
        <h2 className="certificates__heading">Industry Certifications</h2>
        <p className="certificates__subheading">
          Continuous technical advancement verified through professional LinkedIn Learning pathways.
        </p>
      </motion.div>

      <div className="certificates__grid">
        {CERTIFICATES.map((cert) => (
          <motion.article
            key={cert.id}
            className={`certificates__card certificates__card--${cert.glowColor}`}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <div className="certificates__card-top">
              <div className={`certificates__icon-wrap certificates__icon-wrap--${cert.glowColor}`}>
                <Award size={24} strokeWidth={1.8} />
              </div>
              
              <h3 className="certificates__title">{cert.title}</h3>
              
              <div className="certificates__meta">
                <span className="certificates__issuer">{cert.issuer}</span>
                <span className="certificates__separator" aria-hidden="true">•</span>
                <span className="certificates__date">{cert.date}</span>
              </div>
              
              <div className="certificates__skills">
                <CheckCircle2 size={16} strokeWidth={2} className="certificates__skills-icon" />
                <p className="certificates__skills-text">{cert.skills}</p>
              </div>
            </div>

            <div className="certificates__card-bottom">
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`certificates__link certificates__link--${cert.glowColor}`}
              >
                Verify Credential ↗
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default CertificateSection;
