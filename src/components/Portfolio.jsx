import React from 'react';

const Portfolio = () => {
    const services = [
        {
            title: 'Mobile App Development',
            description: 'From conception to completion, design and develop brilliant, high-end software for iOS and Android platforms.',
            tags: ['React Native', 'iOS', 'Android']
        },
        {
            title: 'Web App Development',
            description: 'Full-stack web solutions helping businesses reach wider customer bases with modern frameworks.',
            tags: ['React', 'Node.js', 'TypeScript']
        },
        {
            title: 'UI/UX & Creative Design',
            description: 'People-centric brand image and UI/UX ensuring the best possible user experience.',
            tags: ['Figma', 'Prototyping']
        },
        {
            title: 'E-commerce Solutions',
            description: 'Custom-built solutions for online stores with payment integration and inventory management.',
            tags: ['Shopify', 'Stripe']
        },
        {
            title: 'GPU & Parallel Computing',
            description: 'Multicore GPU programming for image analysis and computational tasks using CUDA and OpenCL.',
            tags: ['CUDA', 'OpenCL', 'C++']
        },
        {
            title: 'Digital Marketing',
            description: 'Developing successful marketing strategies proven to increase leads, sales, and revenue.',
            tags: ['SEO', 'Analytics']
        }
    ];

    return (
        <section id="portfolio" className="py-32 px-6 md:px-12 bg-black/40 backdrop-blur-xl relative z-10">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
                    <h2 className="text-5xl md:text-7xl font-anton uppercase tracking-tight leading-none">
                        Work that <br />
                        <span className="text-brand-primary">speaks.</span>
                    </h2>
                    <p className="text-brand-light/60 max-w-sm font-inter text-sm leading-relaxed">
                        From enterprise software to creative photography — crafting solutions that make an impact.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((item, index) => (
                        <div key={index} className="bg-white/[0.03] backdrop-blur-md border border-white/[0.05] p-8 rounded-2xl hover:bg-brand-primary/[0.07] hover:border-brand-primary/20 transition-all duration-500 group">
                            <h3 className="text-xl md:text-2xl font-inter font-bold tracking-tight mb-4">{item.title}</h3>
                            <p className="text-brand-light/60 text-sm mb-6 leading-relaxed font-light">{item.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {item.tags.map((tag, i) => (
                                    <span key={i} className="text-[10px] uppercase tracking-wider font-bold text-brand-primary border border-brand-primary/30 px-3 py-1 rounded-full group-hover:bg-brand-primary group-hover:text-white transition-all duration-300">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Sumpan Studio Spotlight */}
                <div className="mt-16 bg-brand-primary p-12 rounded-3xl overflow-hidden relative group cursor-pointer">
                    <div className="relative z-10 max-w-2xl">
                        <span className="text-white/80 font-inter text-xs font-bold uppercase tracking-[0.3em] mb-4 block">// Featured Project</span>
                        <h3 className="text-4xl md:text-6xl font-anton uppercase text-white mb-6">Sumpan Studio</h3>
                        <p className="text-white font-inter text-lg mb-8 leading-relaxed">
                            A high-end software studio specialized in delivering premium digital experiences. Proudly powered by <a href="https://novtec.se" target="_blank" rel="noopener noreferrer" className="underline hover:text-black transition-colors">Novtec AB</a>.
                        </p>
                        <a href="https://sumpan.studio" target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-brand-primary font-bold px-8 py-4 rounded-full uppercase tracking-widest text-sm hover:bg-brand-dark hover:text-white transition-all duration-300">
                            Visit Studio
                        </a>
                    </div>
                    {/* Abstract Circle for visual interest */}
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform duration-700"></div>
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
