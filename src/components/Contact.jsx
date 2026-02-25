import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-32 px-6 md:px-12 bg-black relative z-10 overflow-hidden">
            <div className="max-w-6xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row gap-16 md:items-center">
                    <div className="md:w-1/2">
                        <h2 className="text-5xl md:text-8xl font-anton uppercase tracking-tight leading-none mb-8">
                            Let's <br />
                            <span className="text-brand-primary">connect.</span>
                        </h2>
                        <p className="text-brand-light/60 font-inter text-lg leading-relaxed max-w-md">
                            Interested in collaborating on 5G Cloud, strategy, or development projects? Let's talk.
                        </p>
                    </div>

                    <div className="md:w-1/2 space-y-6">
                        <a href="mailto:shehryar.x.khan@gmail.com" className="group flex items-center gap-6 p-8 bg-white/[0.02] rounded-2xl border border-white/5 hover:border-brand-primary/30 transition-all duration-500">
                            <div className="w-14 h-14 rounded-full bg-brand-primary/5 flex items-center justify-center group-hover:bg-brand-primary transition-colors duration-500">
                                <Mail className="text-brand-primary group-hover:text-white w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-brand-light/30 text-[10px] uppercase tracking-[0.3em] font-bold mb-1">Email</p>
                                <p className="text-xl font-bold font-inter text-brand-white group-hover:text-brand-primary transition-colors duration-300">shehryar.x.khan@gmail.com</p>
                            </div>
                        </a>

                        <a href="https://wa.me/46731442276" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-6 p-8 bg-white/[0.02] rounded-2xl border border-white/5 hover:border-brand-primary/30 transition-all duration-500">
                            <div className="w-14 h-14 rounded-full bg-brand-primary/5 flex items-center justify-center group-hover:bg-brand-primary transition-colors duration-500">
                                <Phone className="text-brand-primary group-hover:text-white w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-brand-light/30 text-[10px] uppercase tracking-[0.3em] font-bold mb-1">WhatsApp</p>
                                <p className="text-xl font-bold font-inter text-brand-white group-hover:text-brand-primary transition-colors duration-300">+46 731 44 22 76</p>
                            </div>
                        </a>

                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="flex-1 flex items-center gap-6 p-8 bg-white/[0.02] rounded-2xl border border-white/5">
                                <div className="w-14 h-14 rounded-full bg-brand-primary/5 flex items-center justify-center">
                                    <MapPin className="text-brand-primary w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-brand-light/30 text-[10px] uppercase tracking-[0.3em] font-bold mb-1">Location</p>
                                    <p className="text-lg font-bold font-inter text-brand-white">Stockholm, Sweden</p>
                                </div>
                            </div>
                            <a href="https://novtec.se" target="_blank" rel="noopener noreferrer" className="flex-1 group flex items-center gap-6 p-8 bg-white/[0.02] rounded-2xl border border-white/5 hover:border-brand-primary/30 transition-all duration-500">
                                <div className="w-14 h-14 rounded-full bg-brand-primary/5 flex items-center justify-center group-hover:bg-brand-primary transition-colors duration-500">
                                    <Globe className="text-brand-primary group-hover:text-white w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-brand-light/30 text-[10px] uppercase tracking-[0.3em] font-bold mb-1">Web</p>
                                    <p className="text-lg font-bold font-inter text-brand-white group-hover:text-brand-primary transition-colors duration-300">novtec.se</p>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-24 pt-8 border-t border-brand-white/10 flex flex-col md:flex-row justify-between items-center gap-6 opacity-40 text-xs tracking-widest uppercase font-inter">
                    <p>© 2026 SHEHRYAR KHAN. ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-8">
                        <a href="https://ericsson.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors">Ericsson</a>
                        <a href="https://novtec.se" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors">Novtec</a>
                        <a href="https://sumpan.studio" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors">Sumpan Studio</a>
                    </div>
                </div>
            </div>

            {/* Background Accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/5 rounded-full blur-[150px] pointer-events-none"></div>
        </section>
    );
};

export default Contact;
