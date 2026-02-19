import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-6 md:px-12">
            {/* Left: Logo */}
            <div className="text-white text-xl md:text-2xl font-bold tracking-widest font-sans">
                ✱ VIKTORODDY
            </div>

            {/* Center: Links (Desktop Only) */}
            <div className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide text-white">
                {['PROJECTS', 'BLOG', 'ABOUT', 'RESUME'].map((link) => (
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
            <div className="flex items-center gap-4 group cursor-pointer">
                <span className="hidden md:block text-sm font-medium tracking-wide text-white">
          // HIRE ME
                </span>
                <div className="flex items-center justify-center w-10 h-10 border border-white rounded-full transition-all duration-300 group-hover:bg-white group-hover:border-transparent">
                    <ArrowUpRight
                        className="w-5 h-5 text-white transition-colors duration-300 group-hover:text-[#fd2601]"
                    />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
