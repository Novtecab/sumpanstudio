import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroContent from './components/HeroContent';
import BackgroundElements from './components/BackgroundElements';
import BrandStrip from './components/BrandStrip';
import Experience from './components/Experience';
import Portfolio from './components/Portfolio';
import Skills from './components/Skills';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20, // -10 to 10
        y: (e.clientY / window.innerHeight - 0.5) * 20  // -10 to 10
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-brand-dark text-brand-white">
      <BackgroundElements />

      <div className="relative z-10 w-full">
        {/* Parallax Hero Section */}
        <div
          className="relative h-screen overflow-hidden transition-transform duration-100 ease-out"
          style={{ transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)` }}
        >
          <Navbar />
          <HeroContent />
          <BrandStrip />
        </div>

        {/* Scrollable Content Sections */}
        <main>
          <About />
          <Experience />
          <Portfolio />
          <Skills />
          <Contact />
        </main>
      </div>
    </div>
  );
}

export default App;
