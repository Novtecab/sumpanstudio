import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-32 px-6 md:px-12 bg-brand-dark relative z-10">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-start">
                    {/* Left Column: Heading & Large Text */}
                    <div>
                        <h2 className="text-5xl md:text-8xl font-anton uppercase tracking-tight leading-none mb-12">
                            The Story <br />
                            Behind the <br />
                            <span className="text-brand-primary">Strategy.</span>
                        </h2>
                        <div className="space-y-8 text-brand-light/70 font-inter text-lg md:text-xl leading-relaxed font-light">
                            <p>
                                I am <span className="text-white font-bold">Shehryar Khan</span>, a visionary strategist and technologist with over 15 years of experience leading high-impact initiatives in the telecom and digital landscape.
                            </p>
                            <p>
                                My journey is built on the intersection of <span className="text-brand-primary italic">Deep Tech</span> and <span className="text-brand-primary italic">Business Strategy</span>. From architecting 5G Cloud solutions at Ericsson to founding Sumpan Studio, I've dedicated my career to bridging the gap between complex engineering and commercial execution.
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Key Pillars / Stats */}
                    <div className="space-y-12 lg:pt-24">
                        <div className="p-8 md:p-12 bg-white/[0.02] border border-white/5 rounded-3xl backdrop-blur-sm relative overflow-hidden group">
                            <h3 className="text-brand-primary font-anton text-sm mb-8 uppercase tracking-[0.3em] font-bold">// Core Pillars</h3>

                            <div className="space-y-10">
                                <div>
                                    <h4 className="text-white font-bold text-xl mb-2">Technical Depth</h4>
                                    <p className="text-brand-light/50 text-sm leading-relaxed">
                                        Ph.D. in Electrical & Computer Engineering. Expert in 5G, Cloud Core, and GPU programming.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-xl mb-2">Strategic Vision</h4>
                                    <p className="text-brand-light/50 text-sm leading-relaxed">
                                        Leading sales programs and portfolio strategy for multi-billion dollar domains at Ericsson.
                                    </p>
                                </div>
                                <div>
                                    <h4 className="text-white font-bold text-xl mb-2">Entrepreneurial Spirit</h4>
                                    <p className="text-brand-light/50 text-sm leading-relaxed">
                                        Founder of Novtec AB and Sumpan Studio, delivering premium digital products for global clients.
                                    </p>
                                </div>
                            </div>

                            {/* Decorative Accent */}
                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-brand-primary/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                        </div>

                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <span className="block text-4xl md:text-5xl font-anton text-brand-primary leading-none mb-2">15+</span>
                                <span className="text-xs uppercase tracking-widest text-brand-light/30 font-bold font-inter">Years of Experience</span>
                            </div>
                            <div>
                                <span className="block text-4xl md:text-5xl font-anton text-brand-primary leading-none mb-2">5G</span>
                                <span className="text-xs uppercase tracking-widest text-brand-light/30 font-bold font-inter">Cloud Architecture</span>
                            </div>
                        </div>

                        <a href="/shehryar_khan_cv.pdf" download className="inline-block w-full text-center py-6 border border-white/10 rounded-2xl font-anton uppercase tracking-[0.4em] text-brand-light/40 hover:bg-white hover:text-black hover:border-white transition-all duration-500">
                            Download Full CV
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
