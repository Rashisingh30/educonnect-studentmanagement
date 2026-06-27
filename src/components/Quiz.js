import React, { useState } from 'react';
import './Quiz.css';

const questions = [
  {
    q: 'Which UN Sustainable Development Goal focuses on Quality Education?',
    options: ['SDG 2', 'SDG 4', 'SDG 7', 'SDG 11'],
    answer: 1,
    explanation: 'SDG 4 — "Quality Education" — calls for inclusive, equitable education and lifelong learning opportunities for all by 2030.',
  },
  {
    q: 'Approximately how many children are currently out of school worldwide?',
    options: ['50 million', '100 million', '250 million', '500 million'],
    answer: 2,
    explanation: 'Around 250 million children are out of school globally, making education access one of the world\'s most urgent challenges.',
  },
  {
    q: 'What does "inclusive education" primarily mean?',
    options: [
      'Only the best students are included',
      'Every learner participates and belongs, regardless of ability or background',
      'Schools are only in cities',
      'Education only in native languages',
    ],
    answer: 1,
    explanation: 'Inclusive education ensures every learner — regardless of disability, gender, ethnicity, or economic status — participates fully in quality learning.',
  },
  {
    q: 'Which of the following is NOT one of SDG 4\'s 7 official targets?',
    options: [
      'Ensure all children complete primary and secondary education',
      'Ensure all adults achieve literacy and numeracy',
      'Eliminate all private schools globally',
      'Promote global citizenship through education',
    ],
    answer: 2,
    explanation: 'SDG 4 supports diverse education systems — it does not call for eliminating private schools. All other options reflect real SDG 4 targets.',
  },
  {
    q: 'Which organisation published the "Education for All" global monitoring reports?',
    options: ['World Bank', 'UNESCO', 'UNICEF', 'WHO'],
    answer: 1,
    explanation: 'UNESCO (United Nations Educational, Scientific and Cultural Organization) publishes the Global Education Monitoring Report to track SDG 4 progress.',
  },
  {
    q: 'Educating girls generates which of the following benefits?',
    options: [
      'Higher child mortality rates',
      'Lower economic growth',
      'Improved health, lower poverty, and stronger communities',
      'Fewer women in the workforce',
    ],
    answer: 2,
    explanation: 'Every extra year of girls\' schooling reduces child mortality, boosts incomes, and strengthens communities — one of the highest-impact investments in development.',
  },
  {
    q: 'What is "lifelong learning" as defined by SDG 4?',
    options: [
      'Only formal schooling from age 5–18',
      'Learning that continues across all life stages, from early childhood to old age',
      'Online learning only',
      'Learning only in universities',
    ],
    answer: 1,
    explanation: 'Lifelong learning recognises that education does not end at school — it encompasses early childhood, vocational training, higher education, and adult learning.',
  },
  {
    q: 'By what year are the Sustainable Development Goals — including SDG 4 — meant to be achieved?',
    options: ['2025', '2030', '2040', '2050'],
    answer: 1,
    explanation: 'The 17 SDGs were adopted in 2015 and are all targeted for achievement by 2030, giving the world a 15-year window to transform education globally.',
  },
];

const BADGES = [
  { min: 0,  label: 'Keep Learning 🌱',   desc: 'Every expert starts somewhere. Review the materials and try again!' },
  { min: 3,  label: 'Rising Learner 📗',  desc: 'Good effort! You\'re building your SDG knowledge.' },
  { min: 5,  label: 'SDG Champion 🌟',    desc: 'Impressive! You have a strong understanding of SDG 4.' },
  { min: 7,  label: 'Education Hero 🏆',  desc: 'Outstanding! You\'re an SDG 4 expert — share your knowledge!' },
];

function getBadge(score) {
  let badge = BADGES[0];
  for (const b of BADGES) {
    if (score >= b.min) badge = b;
  }
  return badge;
}

function Quiz() {
  const [current, setCurrent]   = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore]       = useState(0);
  const [answers, setAnswers]   = useState([]);
  const [done, setDone]         = useState(false);
  const [showExp, setShowExp]   = useState(false);

  const q = questions[current];

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowExp(true);
    const correct = idx === q.answer;
    if (correct) setScore((s) => s + 1);
    setAnswers((a) => [...a, { selected: idx, correct }]);
  };

  const handleNext = () => {
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setShowExp(false);
    } else {
      setDone(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0); setSelected(null); setScore(0);
    setAnswers([]); setDone(false); setShowExp(false);
  };

  if (done) {
    const badge = getBadge(score);
    const pct   = Math.round((score / questions.length) * 100);
    return (
      <div className="quiz-page">
        <section className="page-hero"><h1>📝 SDG 4 Quiz</h1><p>Test your knowledge about Quality Education and SDG 4.</p></section>
        <div className="page-body">
          <div className="result-card">
            <div className="result-badge-ring" style={{ '--pct': pct }}>
              <div className="result-badge-inner">
                <strong>{score}/{questions.length}</strong>
                <span>{pct}%</span>
              </div>
            </div>
            <h2>{badge.label}</h2>
            <p className="result-desc">{badge.desc}</p>

            <div className="result-breakdown">
              {questions.map((qs, i) => {
                const a = answers[i];
                return (
                  <div key={i} className={`result-row ${a?.correct ? 'correct' : 'wrong'}`}>
                    <span className="result-num">Q{i + 1}</span>
                    <span className="result-q">{qs.q}</span>
                    <span className="result-icon">{a?.correct ? '✅' : '❌'}</span>
                  </div>
                );
              })}
            </div>

            <button className="btn btn-primary" onClick={handleRestart}>🔄 Try Again</button>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((current) / questions.length) * 100;

  return (
    <div className="quiz-page">
      <section className="page-hero">
        <h1>📝 SDG 4 Quiz</h1>
        <p>Test your knowledge about Quality Education and SDG 4. 8 questions — good luck!</p>
      </section>

      <div className="page-body">
        <div className="quiz-shell">
          {/* Progress */}
          <div className="quiz-progress-bar-track">
            <div className="quiz-progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="quiz-meta">
            <span>Question {current + 1} of {questions.length}</span>
            <span>Score: {score}</span>
          </div>

          {/* Question */}
          <h2 className="quiz-question">{q.q}</h2>

          {/* Options */}
          <div className="quiz-options">
            {q.options.map((opt, idx) => {
              let cls = 'quiz-option';
              if (selected !== null) {
                if (idx === q.answer)        cls += ' correct';
                else if (idx === selected)   cls += ' wrong';
                else                         cls += ' dimmed';
              }
              return (
                <button key={idx} className={cls} onClick={() => handleSelect(idx)}>
                  <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExp && (
            <div className={`quiz-explanation ${selected === q.answer ? 'correct' : 'wrong'}`}>
              <strong>{selected === q.answer ? '✅ Correct!' : '❌ Incorrect'}</strong>
              <p>{q.explanation}</p>
            </div>
          )}

          {selected !== null && (
            <button className="btn btn-primary quiz-next-btn" onClick={handleNext}>
              {current + 1 < questions.length ? 'Next Question →' : 'See Results 🏆'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Quiz;