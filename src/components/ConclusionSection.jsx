import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

const ConclusionSection = () => {
    return (
        <SectionWrapper className="relative">
            <section className="py-48 px-6 md:px-12 max-w-7xl mx-auto text-center relative">
                {/* Decorative Background Elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-mars-primary/10 to-transparent" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-full bg-gradient-to-b from-transparent via-mars-primary/10 to-transparent" />

                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10"
                >
                    <motion.div
                        animate={{
                            boxShadow: ["0 0 20px rgba(193,68,14,0.2)", "0 0 50px rgba(193,68,14,0.4)", "0 0 20px rgba(193,68,14,0.2)"]
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="inline-block px-8 py-3 rounded-full border border-mars-primary/30 bg-mars-primary/10 text-mars-secondary text-xs font-black uppercase tracking-[0.4em] mb-12"
                    >
                        Mission Status: Complete
                    </motion.div>

                    <h2 className="text-6xl md:text-9xl font-black mb-10 tracking-tighter leading-none">
                        A NEW <span className="text-mars-primary">FRONTIER</span><br />
                        AWAITS.
                    </h2>

                    <p className="text-mars-highlight/40 text-xl md:text-2xl max-w-3xl mx-auto mb-20 font-medium">
                        The journey to Mars is more than a flight—it's the next chapter in the human story. Thank you for traveling with Zero G.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                        <motion.button
                            whileHover={{ scale: 1.05, y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className="px-12 py-5 bg-white text-slate-950 font-black uppercase tracking-widest text-xs rounded-full shadow-2xl transition-all hover:bg-mars-highlight/20"
                        >
                            Return to Base
                        </motion.button>

                        <div className="flex gap-6">
                            <SocialIcon icon="𝕏" label="Twitter" />
                            <SocialIcon icon="🛰️" label="Discord" />
                            <SocialIcon icon="📸" label="Instagram" />
                        </div>
                    </div>
                </motion.div>

                {/* Ambient Particles */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
                    {[...Array(15)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [0, -50, 0],
                                opacity: [0, 1, 0]
                            }}
                            transition={{
                                duration: Math.random() * 5 + 5,
                                repeat: Infinity,
                                delay: Math.random() * 5
                            }}
                            className="absolute w-1 h-1 bg-white rounded-full"
                            style={{
                                left: Math.random() * 100 + '%',
                                top: Math.random() * 100 + '%'
                            }}
                        />
                    ))}
                </div>
            </section>

            <footer className="py-12 border-t border-white/5 text-center mt-20">
                <p className="text-white/20 text-[10px] font-mono uppercase tracking-[0.5em]">
                    &copy; 2026 Zero G Exploration // Beyond the Clouds
                </p>
            </footer>
        </SectionWrapper>
    );
};

const SocialIcon = ({ icon, label }) => (
    <motion.a
        href="#"
        whileHover={{ y: -5, color: '#ff6b35' }}
        className="w-14 h-14 rounded-full glass flex items-center justify-center text-xl transition-colors border border-white/5 hover:border-mars-primary/30"
        aria-label={label}
    >
        {icon}
    </motion.a>
);

export default ConclusionSection;
