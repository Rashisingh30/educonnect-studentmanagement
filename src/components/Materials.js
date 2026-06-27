import React, { useState } from 'react';
import './Materials.css';

const categories = ['All', 'Reports', 'Guides', 'Toolkits', 'Research'];

const materials = [
  {
    icon: '📄',
    title: 'UNESCO Education for All Report',
    category: 'Reports',
    desc: 'A comprehensive global monitoring report tracking progress toward education goals worldwide, with data from 180+ countries.',
    tags: ['UNESCO', 'Global', '2023'],
    link: 'https://www.unesco.org/en/education',
  },
  {
    icon: '📘',
    title: 'Teaching in Inclusive Classrooms',
    category: 'Guides',
    desc: 'Practical strategies for educators to support students with diverse learning needs and backgrounds in every classroom.',
    tags: ['Inclusion', 'Teachers', 'Practical'],
    link: 'https://www.unicef.org/education',
  },
  {
    icon: '🧰',
    title: 'SDG 4 Educator Toolkit',
    category: 'Toolkits',
    desc: 'Ready-to-use lesson plans, worksheets, and activities that integrate SDG 4 themes into primary and secondary curricula.',
    tags: ['SDG 4', 'K-12', 'Lesson Plans'],
    link: 'https://sdgs.un.org/goals/goal4',
  },
  {
    icon: '🔬',
    title: 'Learning Outcomes: Global Evidence',
    category: 'Research',
    desc: 'Meta-analysis of 500+ studies examining what teaching methods most reliably improve learning outcomes in low-resource settings.',
    tags: ['Evidence', 'Research', 'Methods'],
    link: 'https://www.worldbank.org/en/topic/education',
  },
  {
    icon: '📑',
    title: 'Girls\' Education Progress Report 2024',
    category: 'Reports',
    desc: 'Tracking global progress in closing gender gaps in school enrollment, completion, and learning achievement.',
    tags: ['Gender', 'Girls', '2024'],
    link: 'https://www.unicef.org/education',
  },
  {
    icon: '🗺️',
    title: 'EdTech in Developing Contexts: A Guide',
    category: 'Guides',
    desc: 'How to deploy technology for learning in low-connectivity, low-device environments — with real case studies from 12 countries.',
    tags: ['EdTech', 'Low-resource', 'Digital'],
    link: 'https://www.worldbank.org/en/topic/edutech',
  },
  {
    icon: '🧾',
    title: 'Community Schools Implementation Kit',
    category: 'Toolkits',
    desc: 'Step-by-step guidance for communities to establish and sustain local learning centres where formal schools are absent.',
    tags: ['Community', 'Grassroots', 'Implementation'],
    link: 'https://sdgs.un.org/goals/goal4',
  },
  {
    icon: '📊',
    title: 'Cost of Learning Loss: Research Brief',
    category: 'Research',
    desc: 'Economic and social analysis of the long-term impact of learning loss — and the returns on investing in quality education.',
    tags: ['Economics', 'Research', 'Policy'],
    link: 'https://www.worldbank.org/en/topic/education',
  },
];

function Materials() {
  const [active, setActive] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = materials.filter((m) => {
    const matchCat  = active === 'All' || m.category === active;
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase()) ||
                        m.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="materials-page">
      <section className="page-hero">
        <h1>📚 Study Materials</h1>
        <p>Curated reports, guides, toolkits, and research to deepen your understanding of quality education worldwide.</p>
      </section>

      <div className="page-body">
        {/* Filter bar */}
        <div className="materials-controls">
          <input
            type="text"
            className="materials-search"
            placeholder="🔍 Search materials..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="category-tabs">
            {categories.map((c) => (
              <button
                key={c}
                className={`cat-tab${active === c ? ' active' : ''}`}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="no-results">
            <span>🔍</span>
            <p>No materials found. Try a different search or category.</p>
          </div>
        ) : (
          <div className="materials-grid">
            {filtered.map((m) => (
              <a
                key={m.title}
                href={m.link}
                target="_blank"
                rel="noopener noreferrer"
                className="material-card card"
              >
                <div className="material-card-top">
                  <span className="material-icon">{m.icon}</span>
                  <span className="material-category">{m.category}</span>
                </div>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
                <div className="material-tags">
                  {m.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <span className="material-link">Open resource ↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Materials;