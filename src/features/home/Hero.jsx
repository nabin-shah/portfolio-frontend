import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Code2,
  Server,
  Box,
  GitBranch,
  Terminal,
  Code,
  Hexagon,
  Database,
  Cloud,
  Network
} from 'lucide-react';
import profileImg from '../../assets/profile.jpg';
import './Hero.css';

/**
 * Hero — Apple-style cinematic product reveal section.
 *
 * 2-column split layout:
 *   Left  → Headline, subtitle, CTA buttons
 *   Right → Floating portrait with radial glow backdrop
 *
 * All elements fade/slide in with staggered Framer Motion animations.
 */

/* Stagger container for orchestrated child animations */
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

/* Each child fades up into place */
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const TECH_STACK = [
  { name: 'Java', Icon: Code2, color: 'blue', pos: { top: '10%', left: '-5%' }, delay: 0 },
  { name: 'Spring Boot', Icon: Server, color: 'green', pos: { top: '20%', right: '-35%' }, delay: 2.5 },
  { name: 'Docker', Icon: Box, color: 'blue', pos: { bottom: '25%', left: '-5%' }, delay: 1.2 },
  { name: 'Git', Icon: GitBranch, color: 'purple', pos: { bottom: '15%', right: '-25%' }, delay: 3.8 },
  { name: 'Linux', Icon: Terminal, color: 'green', pos: { top: '50%', left: '5%' }, delay: 5.1 },
  { name: 'React', Icon: Code, color: 'blue', pos: { top: '60%', right: '-30%' }, delay: 0.7 },
  { name: 'Node.js', Icon: Hexagon, color: 'green', pos: { top: '-5%', right: '-15%' }, delay: 4.4 },
  { name: 'SQL', Icon: Database, color: 'purple', pos: { bottom: '5%', left: '15%' }, delay: 2.1 },
  { name: 'Cloudflare', Icon: Cloud, color: 'blue', pos: { bottom: '45%', left: '-10%' }, delay: 6.3 },
  { name: 'DS & Algo', Icon: Network, color: 'purple', pos: { top: '-10%', right: '-5%' }, delay: 1.9 }
];

function Hero() {
  return (
    <section className="hero" aria-label="Hero introduction">
      {/* ── Ambient background glow orbs ──────────── */}
      <div className="hero__glow-orb hero__glow-orb--blue" aria-hidden="true" />
      <div className="hero__glow-orb hero__glow-orb--purple" aria-hidden="true" />

      <div className="hero__container">
        {/* ── Left Column: Typography ──────────────── */}
        <motion.div
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Eyebrow tag */}
          <motion.span className="hero__eyebrow" variants={itemVariants}>
            Portfolio · 2026
          </motion.span>

          {/* Headline */}
          <motion.h1 className="hero__headline" variants={itemVariants}>
            I'm Nabin,
            <br />
            Full-Stack Java Developer
            <br />
            <span className="hero__headline-accent">& Systems Engineer.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p className="hero__subtitle" variants={itemVariants}>
            Graduating Infotronic Systems Engineer bridging high-performance
            Java Spring Boot backend architectures with sleek, modern React
            frontend design.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div className="hero__actions" variants={itemVariants}>
            <Link to="/projects" className="hero__btn hero__btn--primary">
              <span>View Engineering Archive</span>
              <ArrowRight size={18} strokeWidth={2} />
            </Link>
            <Link to="/contact" className="hero__btn hero__btn--secondary">
              <MessageCircle size={16} strokeWidth={2} />
              <span>Get in Touch</span>
            </Link>
          </motion.div>

          {/* Photography Teaser */}
          <motion.p className="hero__photography-teaser" variants={itemVariants}>
            Beyond the screen, I am a passionate hobbyist photographer. <br />
            <Link to="/photography" className="hero__photography-link">
              Explore my visual gallery ↗
            </Link>
          </motion.p>
        </motion.div>

        {/* ── Right Column: Avatar Product Showcase ── */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
        >
          {/* Radial glow behind image */}
          <div className="hero__avatar-glow" aria-hidden="true" />

          {/* Floating portrait */}
          <motion.div
            className="hero__avatar-frame"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <img
              src={profileImg}
              alt="Nabin — Full-Stack Developer portrait"
              className="hero__avatar-img"
              loading="eager"
            />
          </motion.div>

          {/* Floating Tech Badges (Multiple, Popping in all directions) */}
          <div className="hero__tech-badge-container">
            {TECH_STACK.map((tech) => {
              const TechIcon = tech.Icon;
              return (
                <motion.div
                  key={tech.name}
                  className={`hero__tech-badge hero__tech-badge--${tech.color}`}
                  style={tech.pos}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    y: [15, 0, -5, -15],
                    scale: [0.9, 1, 1, 0.9],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    delay: tech.delay,
                    ease: "easeInOut",
                  }}
                >
                  <div className="hero__tech-icon-wrap">
                    <TechIcon size={16} strokeWidth={2.5} />
                  </div>
                  <span className="hero__tech-name">{tech.name}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
