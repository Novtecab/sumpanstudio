import React from 'react';

const Experience = () => {
    const experiences = [
        {
            company: 'Ericsson AB',
            role: 'Sales Program & Portfolio Manager — 5G Cloud',
            period: '2021–Present',
            highlights: [
                'Setting up dimensioning strategy across global 5G Cloud Core and Services deployments',
                'TCO modeling for deployment variations; business growth for PC, UDM, IMS, BSS/OSS',
                'Converting strategic analysis into execution for IoT and Cloud solution domains'
            ]
        },
        {
            company: 'Ericsson AB',
            role: 'ONE Hub Ambassador — Technology & New Businesses',
            period: '2022–2024',
            highlights: [
                'Filtered startup ideas for Executive board',
                'Ambassador onboarding and community building',
                'Mergers & Acquisition and intrapreneurial initiatives'
            ]
        },
        {
            company: 'Ericsson AB',
            role: 'Technical Sales Manager — Digital Services',
            period: '2019–2021',
            highlights: [
                'Led competitive and profitable solution strategy, lifecycle management',
                'Directed a team of professionals with cross-product advisory'
            ]
        },
        {
            company: 'Ericsson AB',
            role: 'Software Developer & Product Owner — R&D',
            period: '2015–2019',
            highlights: [
                'Opto Generic processor board with accelerators',
                'Baseband System Manager, Business Area Radio Networks'
            ]
        },
        {
            company: 'Novtec AB',
            role: 'Full-Stack Developer & GPU Programming',
            period: '2017–2024',
            highlights: [
                'Full-stack website development for clients worldwide',
                'Multicore GPU programming and parallel computing for image analysis'
            ]
        },
        {
            company: 'Lycklig AB',
            role: 'Nordic Lead — Business Development & Developer',
            period: '2023–2024',
            highlights: [
                'Researched EU/non-EU trade policies and organisational analysis',
                'Trade manager in consulting and logistics'
            ]
        }
    ];

    return (
        <section id="experience" className="py-32 px-6 md:px-12 bg-brand-dark relative z-10">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
                    <h2 className="text-5xl md:text-7xl font-anton uppercase tracking-tight leading-none">
                        15+ years of <br />
                        <span className="text-brand-primary">impact.</span>
                    </h2>
                    <p className="text-brand-light/60 max-w-xs font-inter text-sm uppercase tracking-widest">
                        // Professional Journey
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-0">
                    {experiences.map((exp, index) => (
                        <div key={index} className="group border-b border-white/[0.05] py-12 flex flex-col md:flex-row gap-8 hover:bg-white/[0.01] transition-all duration-500 first:border-t">
                            <div className="md:w-1/4">
                                <span className="text-brand-primary font-anton text-2xl tracking-tighter">{exp.period}</span>
                                <h4 className="text-brand-light/30 font-inter text-[10px] mt-2 tracking-[0.3em] font-bold uppercase">{exp.company}</h4>
                            </div>
                            <div className="md:w-3/4">
                                <h3 className="text-2xl md:text-4xl font-inter font-bold tracking-tight mb-6 group-hover:text-brand-primary transition-colors duration-300">
                                    {exp.role}
                                </h3>
                                <ul className="space-y-4">
                                    {exp.highlights.map((item, i) => (
                                        <li key={i} className="text-brand-light/60 font-inter text-sm md:text-base flex items-start leading-relaxed font-light">
                                            <span className="text-brand-primary mt-1.5 mr-3 w-1.5 h-1.5 rounded-full bg-brand-primary flex-shrink-0 animate-pulse"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
