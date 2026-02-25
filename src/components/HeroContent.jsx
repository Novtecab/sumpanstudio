import React from 'react';

const HeroContent = () => {
    return (
        <div className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center pt-20 pb-24 md:pb-0 md:h-screen md:overflow-hidden">

            {/* Main Headline */}
            <h1 className="text-[17vw] md:text-[12vw] leading-[0.8] font-anton text-center tracking-[-0.02em] uppercase select-none pointer-events-none relative z-10 mix-blend-overlay opacity-80">
                <span className="block md:inline">STRATEGY</span>{' '}
                <span className="block md:inline">MEETS</span>{' '}
                <span className="block md:inline">CODE</span>
            </h1>

            {/* Central Image with Mask */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[70vw] md:w-[25vw] aspect-[3/4]">
                <div className="w-full h-full relative">
                    <img
                        src="/images/shehryar.png"
                        alt="Shehryar Khan"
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
                <p className="text-sm font-light text-brand-light/60 leading-relaxed font-inter tracking-wide">
                    <span className="text-brand-primary font-bold block mb-2 text-[10px] tracking-[0.3em] font-inter">// ABOUT ME</span>
                    I'm Shehryar — a Sales & Strategy Manager at Ericsson with 15+ years spanning telecom strategy, R&D, entrepreneurship, and full-stack development.
                    <a href="/shehryar_khan_cv.pdf" download className="block mt-4 text-brand-primary font-bold text-[10px] tracking-[0.2em] font-inter hover:underline">// DOWNLOAD CV (.PDF)</a>
                </p>
            </div>

            <div className="absolute top-1/2 right-20 -translate-y-1/2 hidden md:block text-right">
                <h3 className="text-2xl font-bold font-inter leading-none tracking-tighter mb-1">
                    SHEHRYAR <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">KHAN</span>
                </h3>
                <p className="text-[9px] tracking-[0.4em] opacity-40 font-bold uppercase">5G CLOUD · STRATEGY · FULL-STACK</p>
            </div>

            {/* Mobile Content (Stacked Below) */}
            <div className="md:hidden mt-60 w-full px-6 flex flex-col gap-8 text-center relative z-30">
                <div>
                    <h3 className="text-lg font-bold leading-tight font-inter mb-2">
                        SHEHRYAR KHAN
                    </h3>
                    <p className="text-[10px] tracking-[0.2em] opacity-60 mb-4">5G CLOUD · STRATEGY · FULL-STACK</p>
                    <p className="text-sm font-light text-white opacity-80 leading-relaxed font-inter max-w-xs mx-auto">
                        <span className="text-brand-primary font-bold block mb-1 text-xs">// ABOUT ME</span>
                        Strategy meets code: Bridging the gap between business vision and technical execution.
                    </p>
                </div>
            </div>

        </div>
    );
};

export default HeroContent;
