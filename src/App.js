import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { LanguageProvider } from './context/LanguageContext';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import ChatBot from './components/ChatBot';
import LanguageSwitcher from './components/LanguageSwitcher';
import './App.css';

function App() {
  useEffect(() => {
    // Add custom cursor effect
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    const cursorDot = document.createElement('div');
    cursorDot.className = 'custom-cursor-dot';
    document.body.appendChild(cursorDot);

    const moveCursor = (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
    };

    window.addEventListener('mousemove', moveCursor);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      cursor.remove();
      cursorDot.remove();
    };
  }, []);

  return (
    <Provider store={store}>
      <LanguageProvider>
        <div className="App">
          {/* Navigation */}
          <nav className="navbar">
            <div className="navbar-content">
              <div className="navbar-logo">
                <span className="logo-bracket">{'<'}</span>
                <span className="logo-text">Portfolio</span>
                <span className="logo-bracket">{'/>'}</span>
              </div>
              <LanguageSwitcher />
            </div>
          </nav>

          {/* Main Content */}
          <main>
            <Hero />
            <Skills />
            <Experience />
          </main>

          {/* Footer */}
          <footer className="footer">
            <div className="footer-content">
              <p>© 2025 Jakkrich Suwannarak. Built with React & ❤️</p>
              <div className="footer-links">
                <a href="#skills">Skills</a>
                <a href="#experience">Experience</a>
              </div>
            </div>
          </footer>

          {/* Chat Bot */}
          <ChatBot />

          {/* Particles Background */}
          <div className="particles-background">
            {[...Array(50)].map((_, i) => (
              <div key={i} className="particle" style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`
              }}></div>
            ))}
          </div>
        </div>
      </LanguageProvider>
    </Provider>
  );
}

export default App;


