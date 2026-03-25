import React from 'react';
import { motion, useTransform, useScroll } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { useMouseParallax } from './MouseContext';

const MarsSection = ({ gravityMode }) => {
    const { mouseX, mouseY } = useMouseParallax();
    const { scrollYProgress } = useScroll();

    // Planet Parallax
    const planetX = useTransform(mouseX, [-0.5, 0.5], [-40, 40]);
    const planetY = useTransform(mouseY, [-0.5, 0.5], [-40, 40]);

    const explorationCards = [
        {
            id: 1,
            title: "Mountain Peaks",
            coord: "18.65°N, 226.2°E",
            description: "Olympus Mons, the largest volcano in the solar system, stands three times Mount Everest's height."
        },
        {
            id: 2,
            title: "Red Canyons",
            coord: "13.9°S, 59.2°W",
            description: "Valles Marineris, a system of canyons that span the width of the USA."
        },
        {
            id: 3,
            title: "Ancient Rivers",
            coord: "18.4°N, 77.7°E",
            description: "Dry riverbeds from a time when Mars held vast oceans of liquid water."
        }
    ];

    return (
        <SectionWrapper>
            <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto min-h-screen relative flex flex-col items-center">

                {/* Background Radar / Scan Overlay */}
                <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-red-500/20 rounded-full" />
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-t border-red-500/10 rounded-full"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center w-full relative z-10">
                    {/* Left: Enhanced Mars Planet */}
                    <div className="relative flex items-center justify-center h-[500px] lg:h-[700px]">

                        {/* Interactive Mars with Surface Detail */}
                        <motion.div
                            style={{ x: planetX, y: planetY }}
                            className="relative"
                        >
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
                                className="w-64 h-64 md:w-[500px] md:h-[500px] rounded-full relative overflow-hidden shadow-[inset_-40px_-40px_100px_rgba(0,0,0,0.95),inset_40px_40px_100px_rgba(255,100,100,0.05),0_0_150px_rgba(239,68,68,0.2)]"
                                style={{
                                    background: "radial-gradient(circle at 40% 40%, #fdba74 0%, #ef4444 30%, #991b1b 70%, #450a0a 100%)",
                                }}
                            >
                                {/* High-Contrast Texture Overlays */}
                                <div className="absolute inset-0 opacity-25 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay rotate-12 scale-150" />
                                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-screen" />

                                {/* Deep Crater Shadows */}
                                <div className="absolute top-1/4 left-1/3 w-32 h-16 bg-black/30 rounded-full blur-3xl rotate-[-30deg]" />
                                <div className="absolute bottom-1/3 right-1/4 w-40 h-24 bg-black/25 rounded-full blur-3xl" />

                                {/* Rim Light Bloom */}
                                <div className="absolute inset-0 rounded-full border border-red-400/20 shadow-[inset_0_0_60px_rgba(255,100,100,0.1)]" />
                            </motion.div>

                            {/* Landing Target Pulse HUD */}
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                whileInView={{ scale: 1, opacity: 1 }}
                                className="absolute top-[35%] right-[38%] z-40"
                            >
                                <div className="relative">
                                    <motion.div
                                        animate={{ scale: [1, 2.8, 1], opacity: [0.6, 0, 0.6] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="absolute inset-0 -m-4 border border-red-500 rounded-full"
                                    />
                                    <div className="w-3 h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)] z-10 relative" />

                                    {/* Data Connection Tag */}
                                    <div className="absolute top-[-50px] left-8 whitespace-nowrap hidden md:block">
                                        <div className="flex flex-col items-start">
                                            <span className="text-[10px] font-black text-red-500 bg-black/60 px-2 py-0.5 rounded border border-red-500/20 shadow-xl">TARGET_LOCK: JEZERO CRATER</span>
                                            <div className="w-[1px] h-10 bg-red-500/40 ml-2" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Right: Exploration Content */}
                    <div className="text-left space-y-12 relative">
                        <div className="relative z-10">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 mb-6 mission-text"
                            >
                                <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                                <span className="text-[10px] uppercase tracking-[0.4em] font-black text-red-400">Mission Phase 04 // Arrival</span>
                            </motion.div>

                            <h2 className="text-6xl md:text-9xl font-black mb-10 leading-[0.8] tracking-tighter uppercase text-white">
                                EXPLORE <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-b from-red-500 to-red-900 drop-shadow-[0_0_30px_rgba(239,68,68,0.3)]">MARS</span>
                            </h2>
                            <p className="text-red-100/30 text-xl font-medium leading-relaxed italic max-w-lg mb-16">
                                "The second home of humanity awaits. Beyond the red dust lies a story four billion years in the making."
                            </p>
                        </div>

                        {/* Interactive Data Cards */}
                        <div className="grid grid-cols-1 gap-6 relative z-10 pr-4">
                            {explorationCards.map((card, i) => (
                                <motion.div
                                    key={card.id}
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.2 }}
                                    whileHover={{ x: 10, scale: 1.02, borderColor: "rgba(239,68,68,0.3)" }}
                                    className="glass-premium p-8 rounded-[30px] border border-white/5 transition-all duration-500 group cursor-crosshair relative overflow-hidden"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="space-y-1">
                                            <h3 className="text-xl font-black uppercase text-white tracking-tighter group-hover:text-red-500 transition-colors">{card.title}</h3>
                                            <span className="text-[10px] font-mono text-white/30 tracking-[0.2em] font-bold">{card.coord}</span>
                                        </div>
                                        <div className="w-3 h-3 border border-red-500/40 rounded-full flex items-center justify-center">
                                            <div className="w-1 h-1 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    </div>
                                    <p className="text-[11px] text-white/40 leading-relaxed max-w-sm group-hover:text-red-100/40 transition-colors uppercase font-bold tracking-tight italic">
                                        "{card.description}"
                                    </p>

                                    {/* Abstract Card Decoration */}
                                    <div className="absolute right-[-20px] bottom-[-20px] w-24 h-24 bg-red-500/5 rounded-full blur-2xl group-hover:bg-red-500/10 transition-colors" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Mission Dashboard Update */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="glass-premium px-10 py-5 rounded-[40px] border-red-500/10 flex flex-col md:flex-row items-center gap-12 mt-20 relative z-20 shadow-2xl backdrop-blur-3xl hover:border-red-500/30 transition-all duration-700"
                >
                    {[
                        { l: "Landing Mode", v: "JEZERO CRATER", color: "text-red-500" },
                        { l: "Gravity Lock", v: "0.38G", color: "text-red-100" },
                        { l: "Temperature", v: "-63°C", color: "text-red-400" },
                        { l: "Radar Scan", v: "RESOLVING", color: "text-orange-400", pulse: true }
                    ].map((item, i) => (
                        <div key={i} className="flex flex-col items-center md:items-start group/status">
                            <span className="text-[9px] uppercase tracking-[0.4em] text-red-500/40 font-black mb-1 transition-colors group-hover/status:text-red-500/60">{item.l}</span>
                            <div className="flex items-center gap-2">
                                <span className={`text-sm font-black uppercase tracking-[0.2em] ${item.color}`}>{item.v}</span>
                                {item.pulse && <div className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-ping" />}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </section>
        </SectionWrapper>
    );
};

export default MarsSection;
