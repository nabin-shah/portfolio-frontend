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
    id: 'rf-thesis',
    Icon: Radar,
    glowColor: 'blue',
    role: 'Bachelor Thesis Engineer — Automated Drone Detection System',
    company: 'RF-Frontend GmbH (Kamp-Lintfort, Germany)',
    timeframe: 'Jan 2026 – Present',
    highlights: [
      'Architecting and prototyping an automated drone detection system integrating real-time RF signal analysis with optical camera verification.',
      'Engineered the hardware control layer using microcontrollers and motorized servo mechanics to dynamically direct antenna positioning.',
      'Interfaced an Aaronia SPECTRAN V6 Plus real-time spectrum analyzer (sweeping up to 6 GHz) with a custom web control interface.',
      'Built a full-stack web application (HTML/CSS/JS, Python, currently refactoring backend to Java Spring Boot) for real-time telemetry tracking, live camera feeds, and automated optical alert captures upon drone detection.',
    ],
  },
  {
    id: 'vorwerk',
    Icon: Cpu,
    glowColor: 'purple',
    role: 'Field Service Engineer',
    company: 'Vorwerk Elektrowerk GmbH Co. KG (Wuppertal, Germany)',
    timeframe: 'Sept 2024 – Dec 2025',
    highlights: [
      'Provided on-site and remote diagnostics for desktop systems, servers, and enterprise peripherals across large-scale IT environments.',
      'Managed Active Directory permissions and executed modern workplace deployments (Windows 11) while ensuring minimal business disruption.',
      'Managed critical incident escalation and SLA compliance utilizing ServiceNow ticket orchestration.',
    ],
  },
  {
    id: 'rf-intern',
    Icon: Briefcase,
    glowColor: 'green',
    role: 'Project Intern — Embedded IoT Systems',
    company: 'RF-Frontend GmbH (Kamp-Lintfort, Germany)',
    timeframe: 'Oct 2022 – Jan 2023',
    highlights: [
      'Developed an ESP32-based IoT system for real-time environmental monitoring, optimizing C/C++ firmware for wireless sensor telemetry.',
      'Built a responsive web interface (HTML/CSS/JS) for live data visualization and remote device control.',
      'Implemented RESTful APIs and MQTT protocols for seamless sensor-to-cloud communication.',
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
