import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

function App() {
  const [theme, setTheme] = useState('dark');
  const [clickEffects, setClickEffects] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const handleAppClick = (e) => {
    const baseId = Date.now();
    const newEffects = [
      { id: baseId + 1, type: 'bar', x: e.clientX, y: e.clientY },
      { id: baseId + 2, type: 'bar', x: e.clientX - 15, y: e.clientY + 5 },
      { id: baseId + 3, type: 'bar', x: e.clientX + 15, y: e.clientY + 5 },
      { id: baseId + 4, type: 'lightning', x: e.clientX, y: e.clientY, angle: '15deg' },
      { id: baseId + 5, type: 'lightning', x: e.clientX, y: e.clientY, angle: '-25deg' },
      { id: baseId + 6, type: 'lightning', x: e.clientX, y: e.clientY, angle: '45deg' },
      { id: baseId + 7, type: 'lightning', x: e.clientX, y: e.clientY, angle: '-55deg' },
    ];

    setClickEffects((prev) => [...prev, ...newEffects]);

    setTimeout(() => {
      setClickEffects((prev) => prev.filter(item => !newEffects.some(n => n.id === item.id)));
    }, 1000);
  };

  return (
    <div className="app" onClick={handleAppClick}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <footer style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)' }}>
        <p>© {new Date().getFullYear()} Deepanandham P. All rights reserved.</p>
      </footer>

      {/* Floating Bars and Lightning Spark Container */}
      <div className="click-effect-container">
        {clickEffects.map((eff) => (
          eff.type === 'bar' ? (
            <div 
              key={eff.id} 
              className="floating-bar" 
              style={{ left: eff.x, top: eff.y }} 
            />
          ) : (
            <div 
              key={eff.id} 
              className="lightning-bolt" 
              style={{ left: eff.x, top: eff.y, '--angle': eff.angle }} 
            />
          )
        ))}
      </div>
    </div>
  );
}

export default App;
