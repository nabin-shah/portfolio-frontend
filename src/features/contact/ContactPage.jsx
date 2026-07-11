import { motion } from 'framer-motion';
import { Mail, Phone, Link, MapPin } from 'lucide-react';
import ContactForm from './ContactForm';
import './ContactPage.css';

/**
 * ContactPage — Standalone /contact page.
 *
 * Split layout:
 *   Left  → Contact details in glowing glassmorphic badges
 *   Right → Interactive ContactForm wired to POST /api/contact
 */

const CONTACT_DETAILS = [
  {
    id: 'email',
    Icon: Mail,
    label: 'Email',
    value: 'mr.shahnabin@gmail.com',
    href: 'mailto:mr.shahnabin@gmail.com',
    glowColor: 'blue',
  },
  {
    id: 'phone',
    Icon: Phone,
    label: 'Phone',
    value: '+49 152 38048867',
    href: 'tel:+4915238048867',
    glowColor: 'green',
  },
  {
    id: 'linkedin',
    Icon: Link,
    label: 'LinkedIn',
    value: 'Nabin Shah',
    href: 'https://www.linkedin.com/in/nabin-shah-341304174/',
    glowColor: 'purple',
  },
  {
    id: 'location',
    Icon: MapPin,
    label: 'Location',
    value: 'Kamp-Lintfort / Duisburg area, Germany',
    subtext: 'Available for Java / Software Development roles',
    href: null,
    glowColor: 'orange',
  },
];

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

function ContactPage() {
  return (
    <section className="contact-page" aria-label="Contact page">
      <motion.div
        className="contact-page__header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="contact-page__title">Let&rsquo;s Connect</h1>
        <p className="contact-page__subtitle">
          Whether you have a project in mind, a job opportunity, or just want to say hello —
          I&rsquo;d love to hear from you.
        </p>
      </motion.div>

      <div className="contact-page__grid">
        {/* ── Left: Contact details ──────────────── */}
        <motion.div
          className="contact-page__details"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1, delayChildren: 0.3 }}
        >
          {CONTACT_DETAILS.map(({ id, Icon, label, value, subtext, href, glowColor }) => (
            <motion.div
              key={id}
              className={`contact-page__badge contact-page__badge--${glowColor}`}
              variants={itemVariants}
            >
              <div className={`contact-page__badge-icon contact-page__badge-icon--${glowColor}`}>
                <Icon size={20} strokeWidth={1.8} />
              </div>
              <div className="contact-page__badge-text">
                <span className="contact-page__badge-label">{label}</span>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="contact-page__badge-value contact-page__badge-value--link"
                  >
                    {value}
                  </a>
                ) : (
                  <span className="contact-page__badge-value">{value}</span>
                )}
                {subtext && (
                  <span className="contact-page__badge-subtext">{subtext}</span>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Right: Contact form ────────────────── */}
        <motion.div
          className="contact-page__form-wrap"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}

export default ContactPage;
