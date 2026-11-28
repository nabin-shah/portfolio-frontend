import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, MapPin, Camera, Code2, GraduationCap } from 'lucide-react';
import profileImg from '../../assets/profile-grain.png';
import './Hero.css';

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 110, damping: 22 });
  const y = useSpring(pointerY, { stiffness: 110, damping: 22 });

  function movePortrait(event) {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - .5) * 18);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - .5) * 14);
  }

  function resetPortrait() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__topline">
        <span><span className="status-dot" /> Open to software & AI/ML roles</span>
        <span><MapPin size={13} /> Duisburg, Germany</span>
      </div>
      <div className="hero__container">
        <motion.div className="hero__content" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
          <p className="eyebrow hero__eyebrow">SOFTWARE & AI PORTFOLIO</p>
          <h1 id="hero-title" className="hero__headline">Nabin Shah.<br /><em>Software developer.</em></h1>
          <p className="hero__role">Full-stack development <span>·</span> AI & machine learning</p>
          <p className="hero__subtitle">I build web applications with Java, Spring Boot, and React, and explore machine learning with Python and PyTorch. This is where I share my projects, experience, and what I’m learning along the way.</p>
          <a href="#education" className="hero__study"><GraduationCap size={20} strokeWidth={1.5} /><span>Currently studying<span>M.Sc. Artificial Intelligence & Machine Learning · TU Darmstadt</span></span><ArrowDown size={15} /></a>
          <div className="hero__actions">
            <Link to="/projects" className="button button--primary">View my projects <ArrowUpRight size={18} /></Link>
            <Link to="/contact" className="hero__contact">Discuss an opportunity <ArrowUpRight size={16} /></Link>
          </div>
          <div className="hero__note"><Code2 size={17} /><span>Built by me. Hosted on my own home server.</span></div>
        </motion.div>
        <motion.div className="hero__visual" onPointerMove={movePortrait} onPointerLeave={resetPortrait}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8, delay: .15 }}>
          <span className="hero__visual-label">THE PERSON BEHIND THE CODE</span>
          <motion.div className="hero__portrait" style={{ x: reducedMotion ? 0 : x, y: reducedMotion ? 0 : y }}>
            <img src={profileImg} alt="An abstract portrait of Nabin Shah formed from olive and charcoal grains" className="hero__portrait-img" fetchPriority="high" width="1254" height="1254" />
          </motion.div>
          <span className="hero__hello" aria-hidden="true">hello.</span>
          <span className="hero__portrait-caption">Curiosity, in person.</span>
          <Link to="/photography" className="hero__photo-link">
            <span className="hero__camera"><Camera size={19} strokeWidth={1.5} /></span>
            <span>Life beyond the code<small>Through my lens</small></span>
            <ArrowUpRight className="hero__photo-arrow" size={20} />
          </Link>
        </motion.div>
      </div>
      <div className="hero__bottomline"><a href="#selected-work">Scroll to explore <ArrowDown size={14} /></a><span>SOFTWARE · AI / ML · PHOTOGRAPHY</span></div>
    </section>
  );
}
