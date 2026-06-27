import React from 'react';
import './About.css';

const targets = [
  { num: '4.1', text: 'Ensure all girls and boys complete free, equitable, quality primary and secondary education.' },
  { num: '4.2', text: 'Ensure all children have access to quality early childhood development and pre-primary education.' },
  { num: '4.3', text: 'Equal access for women and men to affordable technical, vocational, and tertiary education.' },
  { num: '4.4', text: 'Substantially increase people with relevant technical and vocational skills for employment.' },
  { num: '4.5', text: 'Eliminate gender disparities and ensure equal access for vulnerable populations.' },
  { num: '4.6', text: 'Ensure all youth and majority of adults achieve literacy and numeracy.' },
  { num: '4.7', text: 'Ensure learners acquire knowledge to promote sustainable development and global citizenship.' },
];

const principles = [
  { icon: '⚖️', title: 'Equity',       desc: 'Education must reach the most marginalised — girls, rural communities, people with disabilities.' },
  { icon: '🌐', title: 'Inclusion',    desc: 'No learner left behind. Every system must accommodate diverse learners and learning styles.' },
  { icon: '✅', title: 'Quality',      desc: 'Not just attendance — actual learning outcomes that prepare children for life and work.' },
  { icon: '🔁', title: 'Lifelong',     desc: 'Education does not end at school. Learning across all ages drives personal and economic growth.' },
];

function About() {
  return (
    <div className="about-page">
      <section className="page-hero">
        <h1>📖 About SDG 4</h1>
        <p>Sustainable Development Goal 4 calls for inclusive, equitable, quality education and lifelong learning opportunities for all — by 2030.</p>
      </section>

      <div className="page-body">
        {/* What is SDG 4 */}
        <section className="about-intro">
          <p className="section-label">The Goal</p>
          <h2 className="section-title">Quality Education — Why It Matters</h2>
          <div className="about-intro-grid">
            <div className="about-text">
              <p>SDG 4 is the fourth of 17 Sustainable Development Goals adopted by all United Nations Member States in 2015 as part of the <strong>2030 Agenda for Sustainable Development</strong>. It recognises that education is the foundation for improving people's lives and achieving sustainable development.</p>
              <p>Around the world, 250 million children are not in school. Of those who are, many are not learning the basics. SDG 4 aims to change that — ensuring that every child, everywhere, has access to a quality education that equips them to thrive in the 21st century.</p>
            </div>
            <div className="about-highlight-box">
              <h3>The Core Statement</h3>
              <blockquote>
                "Ensure inclusive and equitable quality education and promote lifelong learning opportunities for all."
              </blockquote>
              <cite>— United Nations, 2015</cite>
            </div>
          </div>
        </section>

        {/* Principles */}
        <section className="about-principles">
          <p className="section-label">Core Principles</p>
          <h2 className="section-title">Four pillars of quality education</h2>
          <div className="principles-grid">
            {principles.map((p) => (
              <div key={p.title} className="principle-card card">
                <span className="principle-icon">{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Targets */}
        <section className="about-targets">
          <p className="section-label">SDG 4 Targets</p>
          <h2 className="section-title">Seven targets for 2030</h2>
          <div className="targets-list">
            {targets.map((t) => (
              <div key={t.num} className="target-row">
                <span className="target-num">{t.num}</span>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;