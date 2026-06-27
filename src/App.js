import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Materials from './components/Materials';
import Videos from './components/Videos';
import Quiz from './components/Quiz';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/materials" element={<Materials />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <footer className="footer">
          <div className="footer-inner">
            <span className="footer-logo">🌍 EduConnect</span>
            <p>Supporting SDG 4 — Quality Education for every learner on Earth.</p>
            <p className="footer-copy">© 2024 EduConnect. Built with ❤️ for a better world.</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;