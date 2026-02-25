import React from 'react';

const BrandStrip = () => {
    const brands = ['ERICSSON', 'NOVTEC', 'LYCKLIG', 'TELENOR', 'SUMPAN STUDIO', 'ATZ'];

    return (
        <div className="absolute bottom-0 left-0 w-full py-6 z-30 bg-gradient-to-t from-black/20 to-transparent">
            <div className="container mx-auto px-6">
                <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-0">
                    {brands.map((brand, index) => (
                        <span
                            key={index}
                            className="text-white/60 font-anton text-lg md:text-2xl tracking-widest hover:text-white transition-colors cursor-default"
                        >
                            {brand}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BrandStrip;
