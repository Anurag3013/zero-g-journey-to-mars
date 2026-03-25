import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { useMouseParallax } from './MouseContext';

const OrbitTransitionSection = ({ gravityMode }) => {
    const { mouseX, mouseY } = useMouseParallax();
    const { scrollYProgress } = useScroll();

    // Parallax and movement effects
    const earthScale = useTransform(scrollYProgress, [0.1, 0.4], [1.2, 0.8]);
    const earthOpacity = useTransform(scrollYProgress, [0.1, 0.3, 0.5], [1, 0.6, 0]);
    const earthY = useTransform(scrollYProgress, [0.1, 0.5], [0, 150]);

    const parallaxX = useTransform(mouseX, [-0.5, 0.5], [-30, 30]);
    const parallaxY = useTransform(mouseY, [-0.5, 0.5], [-30, 30]);

    const shipX = useTransform(scrollYProgress, [0.1, 0.5], [200, 500]);
    const shipY = useTransform(scrollYProgress, [0.1, 0.5], [400, 200]);
    const shipScale = useTransform(scrollYProgress, [0.1, 0.5], [0.8, 0.4]);

    return (
        <SectionWrapper>
            <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto min-h-[1000px] relative flex flex-col items-center justify-center overflow-hidden">

                {/* Background Ambience (Cooler Tones -> Mars warmer) */}
                <div className="absolute inset-0 pointer-events-none z-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(193,68,14,0.08),transparent_70%)]" />
                </div>

                {/* Advanced Orbital Trajectory Path */}
                <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
                    <svg width="100%" height="100%" viewBox="0 0 1000 1000" fill="none" className="opacity-30 scale-150">
                        {/* Primary Orbit Ring */}
                        <motion.path
                            d="M 100 900 C 200 600 500 400 900 300"
                            stroke="rgba(193,68,14,0.3)"
                            strokeWidth="1.5"
                            strokeDasharray="15 20"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            transition={{ duration: 4, ease: "easeOut" }}
                        />
                        {/* Secondary Faint Ring */}
                        <motion.path
                            d="M 120 920 C 220 620 520 420 920 320"
                            stroke="rgba(193,68,14,0.1)"
                            strokeWidth="1"
                            strokeDasharray="5 10"
                        />
                        {/* Moving Progress Indicator */}
                        <motion.circle
                            r="6"
                            fill="#c1440e"
                            initial={{ offsetDistance: "0%" }}
                            animate={{ offsetDistance: "100%" }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            style={{ offsetPath: "path('M 100 900 C 200 600 500 400 900 300')" }}
                            className="shadow-[0_0_20px_#c1440e]"
                        />
                    </svg>
                </div>

                {/* Section Content */}
                <div className="text-center relative z-40 mb-20 pointer-events-none">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="inline-block px-4 py-1.5 rounded-full border border-mars-primary/20 bg-mars-primary/5 text-mars-primary text-[10px] font-black uppercase tracking-[0.5em] mb-6 mission-text"
                    >
                        // Mission Phase 01.5 // Stable Orbit
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-9xl font-black mb-10 leading-[0.8] tracking-tighter uppercase text-white/90"
                    >
                        LEAVING <span className="text-transparent bg-clip-text bg-gradient-to-b from-mars-secondary to-mars-primary drop-shadow-[0_0_30px_rgba(193,68,14,0.3)]">EARTH</span>
                    </motion.h2>

                    <p className="text-slate-300/30 max-w-xl mx-auto text-xl font-medium leading-relaxed italic">
                        "The engines fade into silence as Earth slips behind us.
                        Gravity loosens its hold, and the mission enters its first stable phase."
                    </p>
                </div>

                {/* The Cinematic Interaction Stage */}
                <div className="relative w-full h-[600px] flex items-center justify-center">

                    {/* Realistic Earth Withdrawal (Parallax + Textures) */}
                    <motion.div
                        style={{ x: parallaxX, y: earthY, scale: earthScale, opacity: earthOpacity }}
                        className="absolute left-[-25%] bottom-[-25%] z-20 pointer-events-none"
                    >
                        <div
                            className="w-[700px] h-[700px] md:w-[900px] md:h-[900px] rounded-full relative overflow-hidden shadow-[inset_60px_60px_180px_rgba(0,0,0,0.9),0_0_120px_rgba(193,68,14,0.15)] group"
                            style={{
                                background: "radial-gradient(circle at 65% 65%, #cbd5e1 0%, #64748b 25%, #334155 60%, #0f172a 100%)",
                            }}
                        >
                            {/* Surface Texture Simulation */}
                            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-screen scale-150 rotate-[-15deg]" />

                            {/* Atmospheric Haze Layer */}
                            <div className="absolute inset-0 rounded-full border-[1.5px] border-white/20 shadow-[inset_0_0_80px_rgba(255,255,255,0.05)]" />

                            {/* Light Flare */}
                            <div className="absolute top-1/4 right-1/4 w-full h-full bg-gradient-to-br from-white/5 to-transparent blur-3xl opacity-50" />
                        </div>
                    </motion.div>

                    {/* The Spacecraft / Capsule drifting away */}
                    <motion.div
                        style={{ x: shipX, y: shipY, scale: shipScale, rotate: useTransform(mouseX, [-0.5, 0.5], [-5, 5]) }}
                        className="relative z-30 pointer-events-none"
                    >
                        <motion.div
                            animate={{ y: [0, -15, 0], rotate: [-1, 1, -1] }}
                            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                            className="w-16 h-20 bg-gradient-to-b from-slate-400 to-slate-800 rounded-lg border border-white/20 shadow-[0_30px_60px_rgba(0,0,0,0.5)] flex flex-col items-center relative"
                        >
                            {/* Capsule Detail */}
                            <div className="w-10 h-4 bg-slate-900/60 rounded-t-sm mt-1" />
                            <div className="w-2 h-0.5 bg-orange-400/60 absolute top-6" />
                            <div className="absolute top-10 left-1 w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse shadow-[0_0_5px_red]" />

                            {/* Reaction Control Thruster Glow */}
                            <motion.div
                                animate={{ opacity: [0.1, 0.4, 0.1] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute -bottom-4 w-6 h-6 bg-orange-500/20 blur-lg rounded-full"
                            />
                        </motion.div>
                    </motion.div>

                    {/* Premium Orbit Mission HUD */}
                    <div className="absolute right-6 md:right-32 top-10 z-50">
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            style={{ y: useTransform(mouseY, [-0.5, 0.5], [15, -15]) }}
                            className="glass-premium p-8 rounded-[30px] border-white/5 space-y-6 backdrop-blur-3xl shadow-2xl w-72 transition-all hover:border-mars-primary/20"
                        >
                            <div className="flex justify-between items-center bg-mars-primary/5 p-3 rounded-xl border border-mars-primary/10">
                                <span className="text-[10px] text-mars-primary font-black uppercase tracking-[0.4em]">Orbit Lock</span>
                                <div className="flex gap-1">
                                    <div className="w-1 h-3 bg-mars-primary/20" />
                                    <div className="w-1 h-3 bg-mars-primary shadow-[0_0_8px_#c1440e]" />
                                </div>
                            </div>
                            <div className="space-y-5 px-1">
                                {[
                                    { label: "Altitude", value: "182.4", unit: "KM" },
                                    { label: "Velocity", value: "7.84", unit: "KM/S" },
                                    { label: "Gravity Load", value: "REDUCING", color: "text-mars-secondary" },
                                    { label: "Orbit Status", value: "NOMINAL", color: "text-green-400" }
                                ].map((item, i) => (
                                    <div key={i} className="flex justify-between items-end group/item">
                                        <div className="flex flex-col">
                                            <span className="text-[9px] text-white/20 font-black uppercase tracking-widest transition-colors group-hover/item:text-mars-primary/50">{item.label}</span>
                                            <div className="flex items-baseline gap-1.5 mt-1">
                                                <span className={`font-mono font-black ${item.color || 'text-white/80'} ${item.unit ? 'text-2xl' : 'text-xs uppercase tracking-tighter'}`}>
                                                    {item.value}
                                                </span>
                                                {item.unit && <span className="text-[10px] text-white/10 font-bold">{item.unit}</span>}
                                            </div>
                                        </div>
                                        {i % 2 === 0 && <div className="w-8 h-px bg-white/5 mb-2" />}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Subtle Environment Overlay */}
                <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10 pointer-events-none" />
                <div className="absolute left-10 bottom-20 z-40 opacity-20 hidden md:block">
                    <div className="w-32 h-32 border border-mars-primary/10 rounded-full flex items-center justify-center">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                            className="w-24 h-24 border-t border-mars-primary/20 rounded-full"
                        />
                        <div className="absolute text-[8px] font-black text-mars-primary/40 uppercase">Azi_Lock</div>
                    </div>
                </div>
            </section>
        </SectionWrapper>
    );
};

export default OrbitTransitionSection;
