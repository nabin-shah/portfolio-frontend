import { motion } from 'framer-motion';
import { GraduationCap, ArrowUpRight } from 'lucide-react';
import './BentoGrid.css';

const EDUCATION = [
  {
    id: 'masters',
    current: true,
    title: 'M.Sc. Artificial Intelligence and Machine Learning',
    institution: 'Technical University of Darmstadt',
    timeframe: 'October 2026 – Present',
    content: 'Master’s studies in artificial intelligence and machine learning, building on my software engineering background.',
    highlight: 'My next chapter: software, machine learning, and AI engineering.',
  },
  {
    id: 'bachelors',
    title: 'B.Sc. Infotronic Systems Engineering',
    institution: 'Hochschule Rhein-Waal',
    timeframe: 'Expected graduation: February 2027',
    content: 'A multidisciplinary engineering foundation with a focus on software development and computer science.',
    highlight: 'Expected grade: 1.6 – 1.8',
  },
  {
    id: 'exchange',
    title: 'B.Sc. Computer Information Systems',
    institution: 'Ferris State University, USA · Exchange',
    timeframe: 'January – June 2024',
    content: 'Advanced Java Programming, Database Systems, and Linux Operating Systems in an international academic setting.',
    highlight: '4.0 GPA · 1.0 German equivalent',
  },
];

export default function BentoGrid() {
  return (
    <section className="bento" id="education" aria-labelledby="education-heading">
      <div className="bento__header">
        <span className="bento__eyebrow">03 / EDUCATION</span>
        <h2 className="bento__heading" id="education-heading">Learning what’s next.</h2>
        <p className="bento__subheading">From a foundation in software to a deeper understanding of artificial intelligence.</p>
      </div>
      <div className="bento__timeline">
        {EDUCATION.map(({ id, current, title, institution, timeframe, content, highlight }) => (
          <motion.article key={id} className={`bento__card${current ? ' bento__card--current' : ''}`}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }} transition={{ duration: .5 }}>
            <div className="bento__card-body">
              <div className="bento__card-top">
                <GraduationCap size={24} strokeWidth={1.5} aria-hidden="true" />
                <span className="bento__period">{timeframe}</span>
                {current && <span className="bento__current-label"><span className="status-dot" /> Currently studying</span>}
              </div>
              <div className="bento__meta">
                <h3 className="bento__card-title">{title}</h3>
                <p className="bento__card-subtitle">{institution}</p>
              </div>
              <p className="bento__card-content">{content}</p>
              <p className="bento__card-highlight"><ArrowUpRight size={14} aria-hidden="true" />{highlight}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
