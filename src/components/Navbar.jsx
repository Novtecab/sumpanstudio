import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-6 md:px-12 backdrop-blur-md bg-black/10 border-b border-white/[0.03]">
            {/* Left: Logo */}
            <div className="text-white text-xl md:text-2xl font-bold tracking-widest font-sans">
                SK.
            </div>

            {/* Center: Links (Desktop Only) */}
            <div className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide text-white">
                {['ABOUT', 'EXPERIENCE', 'PORTFOLIO', 'SKILLS', 'CONTACT'].map((link) => (
                    <a
                        key={link}
                        href={`#${link.toLowerCase()}`}
                        className="hover:opacity-60 transition-opacity duration-300"
                    >
                        {link}
                    </a>
                ))}
            </div>

            {/* Right: Hire Me CTA */}
            <a href="https://www.linkedin.com/in/shehryarkhan1/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group cursor-pointer">
                <span className="hidden md:block text-sm font-medium tracking-wide text-white">
          // HIRE ME
                </span>
                <div className="flex items-center justify-center w-10 h-10 border border-white rounded-full transition-all duration-300 group-hover:bg-white group-hover:border-transparent">
                    <ArrowUpRight
                        className="w-5 h-5 text-white transition-colors duration-300 group-hover:text-brand-primary"
                    />
                </div>
            </a>
        </nav>
    );
};

export default Navbar;
