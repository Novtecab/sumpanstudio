import React from 'react';

const HeroContent = () => {
    return (
        <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center pt-20 pb-24 md:pb-0 md:h-screen md:overflow-hidden">

            {/* Main Headline */}
            <h1 className="text-[17vw] md:text-[12vw] leading-[0.85] font-anton text-center tracking-wide uppercase select-none pointer-events-none relative z-10 mix-blend-overlay opacity-90">
                <span className="block md:inline">NEW</span>{' '}
                <span className="block md:inline">DESIGN</span>{' '}
                <span className="block md:inline">ERA</span>
            </h1>

            {/* Central Image with Mask */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[70vw] md:w-[25vw] aspect-[3/4]">
                <div className="w-full h-full relative">
                    <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                        alt="Portrait"
                        className="w-full h-full object-cover grayscale contrast-125 brightness-110"
                        style={{
                            clipPath: "polygon(10% 0, 100% 0%, 100% 100%, 0 100%, 0% 15%, 5% 10%, 2% 5%)", // Simple rough cut placeholder
                            maskImage: "linear-gradient(to bottom, black 80%, transparent 100%)" // Fade out bottom slightly
                        }}
                    />
                </div>
            </div>

            {/* Floating Elements (Desktop) */}
            <div className="absolute bottom-10 left-10 md:bottom-20 md:left-20 max-w-xs hidden md:block text-left">
                <p className="text-sm font-light text-white opacity-80 leading-relaxed font-inter">
                    <span className="text-[#fd2601] font-bold block mb-1 text-xs">// ABOUT ME</span>
                    I'm Olivia — a freelance UI/UX designer specialized in creating bold, interactive, and user-centric digital experiences.
                </p>
            </div>

            <div className="absolute top-1/2 right-20 -translate-y-1/2 hidden md:block text-right">
                <h3 className="text-xl font-bold leading-tight font-inter">
                    DESIGN THAT <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">SPEAKS YOUR BRAND</span>
                </h3>
            </div>

            {/* Mobile Content (Stacked Below) */}
            <div className="md:hidden mt-60 w-full px-6 flex flex-col gap-8 text-center relative z-30">
                <div>
                    <h3 className="text-lg font-bold leading-tight font-inter mb-2">
                        DESIGN THAT SPEAKS YOUR BRAND
                    </h3>
                    <p className="text-sm font-light text-white opacity-80 leading-relaxed font-inter max-w-xs mx-auto">
                        <span className="text-[#fd2601] font-bold block mb-1 text-xs">// ABOUT ME</span>
                        I'm Olivia — a freelance UI/UX designer specialized in creating bold, interactive, and user-centric digital experiences.
                    </p>
                </div>
            </div>

        </div>
    );
};

export default HeroContent;
