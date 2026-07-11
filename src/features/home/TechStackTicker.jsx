import { motion } from 'framer-motion';
import './TechStackTicker.css';

/**
 * TechStackTicker — Infinite scrolling marquee for keywords.
 *
 * Uses Framer Motion to continuously scroll a row of glassmorphic badges.
 * Duplicates the item list to create a seamless loop.
 */

const KEYWORDS = [
  'Java 17+',
  'Spring Boot 3',
  'React 19',
  'PostgreSQL',
  'Multithreading',
  'Docker',
  'Linux Administration',
  'Cloudflare Tunnels',
  'RESTful APIs',
  'OOP',
  'Socket Programming',
];

function TechStackTicker() {
  // Duplicate the array to ensure the scroll can loop seamlessly without gaps
  const duplicatedKeywords = [...KEYWORDS, ...KEYWORDS];

  return (
    <div className="ticker" aria-label="Core technologies">
      <div className="ticker__fade ticker__fade--left" />
      <div className="ticker__fade ticker__fade--right" />
      
      <motion.div
        className="ticker__track"
        animate={{ x: [0, -1035] }} // Adjust value based on content width to ensure smooth loop
        transition={{
          repeat: Infinity,
          repeatType: 'loop',
          duration: 35,
          ease: 'linear',
        }}
      >
        {duplicatedKeywords.map((keyword, index) => (
          <span key={`${keyword}-${index}`} className="ticker__badge">
            {keyword}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default TechStackTicker;
