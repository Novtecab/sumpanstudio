import React from 'react';

const BackgroundElements = () => {
    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
            {/* Abstract Background Text "OLIVIA" */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center opacity-[0.08] blur-[4px]">
                <svg viewBox="0 0 1000 300" className="w-[150%] md:w-full max-w-none text-white fill-current font-anton uppercase">
                    <text x="50%" y="50%" textAnchor="middle" dy=".35em" fontSize="280">
                        OLIVIA
                    </text>
                </svg>
            </div>

            {/* Glowing Blob: Bottom Right */}
            <div className="absolute -bottom-20 -right-20 w-[300px] h-[300px] bg-[#F4791B] rounded-full blur-[80px] opacity-60 mix-blend-screen animate-pulse-slow"></div>

            {/* Glowing Blob: Bottom Left */}
            <div className="absolute -bottom-40 -left-40 w-[600px] h-[300px] bg-[#F4791B] rounded-full blur-[80px] opacity-60 mix-blend-screen"></div>
        </div>
    );
};

export default BackgroundElements;
