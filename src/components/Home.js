import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const stats = [
  { value: '250M+', label: 'Children out of school globally' },
  { value: '771M',  label: 'Adults lack basic literacy skills' },
  { value: 'SDG 4', label: 'UN Goal: Quality Education by 2030' },
  { value: '↑ 40%', label: 'Income boost with secondary education' },
];

const features = [
  { icon: '📖', title: 'About SDG 4',    desc: 'Understand the vision, targets, and global impact of Sustainable Development Goal 4.', to: '/about' },
  { icon: '📚', title: 'Study Materials', desc: 'Curated resources, guides, and PDFs on education equity and learning strategies.', to: '/materials' },
  { icon: '🎥', title: 'Learning Videos', desc: 'Engaging video content from global educators and thought leaders.', to: '/videos' },
  { icon: '📝', title: 'Take the Quiz',   desc: 'Test your knowledge on SDG 4 and earn your understanding badge.', to: '/quiz' },
  { icon: '📞', title: 'Get in Touch',    desc: 'Have ideas or want to collaborate? Reach out to the EduConnect team.', to: '/contact' },
];

function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="home-hero">
        <div className="hero-bg-pattern" aria-hidden="true" />
        <div className="hero-content">
          <span className="hero-eyebrow">🌍 SDG 4 · Quality Education</span>
          <h1 className="hero-title">
            Learning is a<br />
            <span className="hero-accent">human right.</span>
          </h1>
          <p className="hero-sub">
            EduConnect bridges the global education gap — providing free resources,
            videos, and tools so every learner can thrive, no matter where they start.
          </p>
          <div className="hero-cta-row">
            <Link to="/materials" className="btn btn-primary btn-lg">Explore Resources →</Link>
            <Link to="/quiz"      className="btn btn-outline-light btn-lg">Take the Quiz</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-band">
        {stats.map((s) => (
          <div key={s.label} className="stat-item">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </section>

      {/* Features grid */}
      <section className="features-section">
        <div className="features-section-inner">
          <p className="section-label">What we offer</p>
          <h2 className="section-title">Everything you need to learn and lead</h2>
          <div className="features-grid">
            {features.map((f) => (
              <Link to={f.to} key={f.title} className="feature-card">
                <span className="feature-icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <span className="feature-cta">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Banner CTA */}
      <section className="home-banner">
        <div className="home-banner-inner">
          <h2>Ready to make a difference?</h2>
          <p>Join millions of learners working toward a more educated, equitable world.</p>
          <Link to="/quiz" className="btn btn-primary btn-lg">Start the Quiz →</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;