import React, { useState } from 'react';
import './Videos.css';

const videos = [
  {
    id: 'mHqMNjLNa-E',
    title: 'The 17 Sustainable Development Goals Explained',
    channel: 'United Nations',
    duration: '3:47',
    topic: 'Overview',
    desc: 'A clear, animated breakdown of all 17 SDGs — including SDG 4 on Quality Education — and why each one matters for 2030.',
  },
  {
    id: 'X8eSRsOBJ0E',
    title: 'Why Education Is the Most Powerful Weapon',
    channel: 'TED',
    duration: '18:32',
    topic: 'Motivation',
    desc: "Inspired by Nelson Mandela's words — this talk explores how access to education transforms lives, communities, and nations.",
  },
  {
    id: 'iG9CE55wbtY',
    title: 'Teaching Methods That Work',
    channel: 'TED-Ed',
    duration: '5:04',
    topic: 'Pedagogy',
    desc: 'Research-backed teaching strategies that dramatically improve learning outcomes for diverse students.',
  },
  {
    id: 'sxyKNMrhEvY',
    title: 'Girls\' Education: Changing the World',
    channel: 'UNICEF',
    duration: '4:21',
    topic: 'Equity',
    desc: 'Why educating girls is one of the highest-impact investments a society can make — with stories from girls across the globe.',
  },
  {
    id: 'nFeHZNKGMT4',
    title: 'How Technology Is Closing the Education Gap',
    channel: 'World Economic Forum',
    duration: '7:15',
    topic: 'EdTech',
    desc: 'Examining how mobile learning, AI tutors, and offline apps are bringing quality education to the most remote corners of the world.',
  },
  {
    id: 'UY8mfzCM3Mc',
    title: 'The Importance of Lifelong Learning',
    channel: 'TED',
    duration: '11:03',
    topic: 'Lifelong Learning',
    desc: 'In a fast-changing world, learning doesn\'t stop at graduation — this talk makes the case for curiosity and continuous growth.',
  },
];

function Videos() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="videos-page">
      <section className="page-hero">
        <h1>🎥 Learning Videos</h1>
        <p>Watch curated talks and documentaries on global education, SDG 4, and the power of learning from world-leading experts.</p>
      </section>

      <div className="page-body">
        {selected !== null && (
          <div className="video-player-section">
            <div className="video-player-inner">
              <iframe
                key={selected}
                src={`https://www.youtube.com/embed/${videos[selected].id}?autoplay=1`}
                title={videos[selected].title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="video-player-info">
              <span className="topic-badge">{videos[selected].topic}</span>
              <h2>{videos[selected].title}</h2>
              <p>{videos[selected].desc}</p>
              <button className="btn btn-outline" onClick={() => setSelected(null)}>✕ Close player</button>
            </div>
          </div>
        )}

        <p className="section-label" style={{ marginBottom: 20 }}>Featured Videos</p>
        <div className="videos-grid">
          {videos.map((v, i) => (
            <button
              key={v.id}
              className={`video-card${selected === i ? ' playing' : ''}`}
              onClick={() => setSelected(i)}
            >
              <div className="video-thumb-wrap">
                <img
                  src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                  alt={v.title}
                  className="video-thumb"
                />
                <span className="play-btn" aria-hidden="true">▶</span>
                <span className="video-duration">{v.duration}</span>
              </div>
              <div className="video-meta">
                <span className="topic-badge sm">{v.topic}</span>
                <h3>{v.title}</h3>
                <span className="video-channel">{v.channel}</span>
                <p>{v.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Videos;