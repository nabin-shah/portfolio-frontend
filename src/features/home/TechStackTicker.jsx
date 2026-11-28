import './TechStackTicker.css';

export default function TechStackTicker() {
  return (
    <section className="ticker" aria-label="Core technologies">
      <div className="ticker__inner">
        <span className="ticker__label">MY EVERYDAY TOOLKIT</span>
        <ul className="ticker__list">
          {['Java', 'Spring Boot', 'React', 'Python', 'PyTorch', 'PostgreSQL'].map((name) => (
            <li key={name}><span aria-hidden="true">✳</span>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
