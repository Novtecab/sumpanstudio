import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroContent from './components/HeroContent';
import BackgroundElements from './components/BackgroundElements';
import BrandStrip from './components/BrandStrip';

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
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#fd2601] to-[#f37e1c]">
      <BackgroundElements />

      <div
        className="relative z-10 w-full h-full transition-transform duration-100 ease-out"
        style={{ transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)` }}
      >
        <Navbar />
        <HeroContent />
        <BrandStrip />
      </div>
    </div>
  );
}

export default App;
