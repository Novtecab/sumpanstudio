import React from 'react';

const Skills = () => {
    const skillGroups = [
        {
            title: 'Strong',
            skills: ['AI & Machine Learning (Generative AI, LLMs)', 'RAG Architectures & Agentic Systems', '5G Cloud Strategy & Dimensioning', 'Sales & Portfolio Management', 'Full-Stack Development', 'Cloud & Virtualization (K8s, Docker)']
        },
        {
            title: 'Moderate',
            skills: ['RF/Mixed Signal IC Design', 'Parallel & GPU Computing (CUDA)', 'Embedded Systems & FPGA/ASIC', 'Python, C++, Java, Scala', 'Business Development']
        },
        {
            title: 'Growing',
            skills: ['Quantum Computing', 'Advanced Data Analytics', 'LEAN & Execution Portfolio Strategy']
        }
    ];

    const education = [
        { degree: 'M.S.', field: 'Electrical & Computer Engineering', school: 'Linköping University', year: '2011' }
    ];

    return (
        <section id="skills" className="py-32 px-6 md:px-12 bg-brand-dark relative z-10 border-t border-brand-white/5">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div>
                        <div className="mb-12">
                            <h2 className="text-5xl md:text-7xl font-anton uppercase tracking-tight leading-none mb-6">
                                Built to <br />
                                <span className="text-brand-primary">deliver.</span>
                            </h2>
                            <p className="text-brand-light/60 font-inter text-sm uppercase tracking-widest">
                                // Skills & Expertise
                            </p>
                        </div>

                        <div className="space-y-10">
                            {skillGroups.map((group, index) => (
                                <div key={index}>
                                    <h4 className="text-brand-primary font-anton text-sm mb-4 uppercase tracking-[0.3em] font-bold">{group.title}</h4>
                                    <div className="flex flex-wrap gap-3">
                                        {group.skills.map((skill, i) => (
                                            <span key={i} className="bg-white/[0.02] border border-white/5 px-4 py-2 rounded-lg text-sm text-brand-light/80 font-inter font-light">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white/[0.02] p-8 md:p-12 rounded-3xl border border-white/5 self-start backdrop-blur-sm">
                        <h4 className="text-brand-white font-anton text-xl mb-12 uppercase tracking-[0.4em] opacity-80">// Education</h4>
                        <div className="space-y-10">
                            {education.map((edu, index) => (
                                <div key={index} className="relative pl-8 border-l border-brand-primary/20 py-1 hover:border-brand-primary transition-colors duration-500">
                                    <div className="flex justify-between items-start mb-2">
                                        <h5 className="text-lg font-bold font-inter text-brand-white tracking-tight">{edu.degree}</h5>
                                        <span className="text-brand-primary font-anton text-xs tracking-widest">{edu.year}</span>
                                    </div>
                                    <p className="text-brand-primary font-inter text-[10px] font-bold uppercase tracking-[0.2em] mb-1">{edu.field}</p>
                                    <p className="text-brand-light/40 font-inter text-xs uppercase tracking-wider">{edu.school}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
