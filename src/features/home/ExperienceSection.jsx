import { motion } from 'framer-motion';
import { Radar, Cpu, Briefcase, CalendarDays } from 'lucide-react';
import './ExperienceSection.css';

/**
 * ExperienceSection — Scroll-triggered professional timeline.
 *
 * Vertical timeline with glowing glassmorphic cards.
 * Each card fades up on scroll via framer-motion `whileInView`.
 */

const EXPERIENCES = [
  {
    id: 'rf-frontend',
    Icon: Radar,
    glowColor: 'blue',
    role: 'Bachelor Thesis & Project Intern',
    company: 'RF-Frontend GmbH',
    timeframe: 'Oct 2022 – Jan 2023 & Current Thesis',
    highlights: [
      'Designing an automated drone detection system integrating RF signal analysis with optical verification using Python and real-time spectrum analysers.',
      'Developed an ESP32-based IoT system for environmental monitoring with C/C++ firmware and MQTT communication.',
      'Built a responsive web interface (HTML/CSS/JS) and RESTful APIs for real-time sensor-to-cloud data visualisation and remote device control.',
    ],
  },
  {
    id: 'vorwerk',
    Icon: Cpu,
    glowColor: 'purple',
    role: 'Field Service Engineer',
    company: 'Vorwerk Elektrowerk GmbH Co. KG',
    timeframe: 'Sept 2024 – Dec 2025 · Wuppertal, Germany',
    highlights: [
      'Executed large-scale IT infrastructure deployments and system diagnostics across enterprise networks, managing Active Directory and Windows 11 environments.',
      'Managed critical incident escalation via ServiceNow, consistently exceeding SLAs and ensuring minimal business disruption.',
      'Demonstrated strong analytical troubleshooting, systems networking, and enterprise IT reliability.',
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function ExperienceSection() {
  return (
    <section className="experience" aria-label="Professional experience">
      {/* Section header */}
      <motion.div
        className="experience__header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        <span className="experience__eyebrow">Career</span>
        <h2 className="experience__heading">
          Engineering Experience
          <span className="experience__heading-accent"> & Industry Application</span>
        </h2>
      </motion.div>

      {/* Timeline */}
      <div className="experience__timeline">
        {/* Vertical line */}
        <div className="experience__line" aria-hidden="true" />

        {EXPERIENCES.map(({ id, Icon, glowColor, role, company, timeframe, highlights }, index) => (
          <motion.article
            key={id}
            className="experience__card"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {/* Timeline dot */}
            <div className={`experience__dot experience__dot--${glowColor}`} aria-hidden="true">
              <span className="experience__dot-ping" />
            </div>

            {/* Card body */}
            <div className="experience__card-body">
              {/* Icon */}
              <div className={`experience__icon-wrap experience__icon-wrap--${glowColor}`}>
                <Icon size={22} strokeWidth={1.6} />
              </div>

              {/* Meta */}
              <div className="experience__meta">
                <h3 className="experience__role">{role}</h3>
                <p className="experience__company">
                  <Briefcase size={14} strokeWidth={1.8} />
                  {company}
                </p>
                <p className="experience__timeframe">
                  <CalendarDays size={14} strokeWidth={1.8} />
                  {timeframe}
                </p>
              </div>

              {/* Highlights */}
              <ul className="experience__highlights">
                {highlights.map((item, i) => (
                  <li key={i} className="experience__highlight">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;
