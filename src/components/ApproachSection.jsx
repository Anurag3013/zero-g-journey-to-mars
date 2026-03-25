import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { useMouseParallax } from './MouseContext';

const ApproachSection = ({ gravityMode }) => {
    const sectionRef = useRef(null);
    const { mouseX, mouseY } = useMouseParallax();
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    // Parallax Transforms
    const marsRotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
    const marsRotateY = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);
    const hudParallaxX = useTransform(mouseX, [-0.5, 0.5], [-35, 35]);
    const hudParallaxY = useTransform(mouseY, [-0.5, 0.5], [-35, 35]);

    // Scroll-based Approach
    const marsScale = useTransform(scrollYProgress, [0.1, 0.8], [0.6, 1.8]);
    const marsOpacity = useTransform(scrollYProgress, [0.1, 0.2, 0.8, 0.9], [0, 1, 0.8, 0]);
    const marsY = useTransform(scrollYProgress, [0.1, 0.8], [200, -150]);

    // Spacecraft Trajectory Progress
    const pathProgress = useTransform(scrollYProgress, [0.1, 0.8], [0, 1]);

    return (
        <SectionWrapper>
            <section
                ref={sectionRef}
                className="py-24 px-6 md:px-12 max-w-7xl mx-auto min-h-[1200px] relative flex flex-col items-center justify-center overflow-hidden cursor-crosshair"
            >
                {/* Trajectory Layer (Back Segments for Depth Illusion) */}
                <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center mix-blend-screen opacity-20">
                    <TrajectorySVG progress={pathProgress} isBack={true} />
                </div>

                {/* Section Header */}
                <div className="text-center relative z-40 mb-20 pointer-events-none">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-mars-primary/5 border border-mars-primary/20 mb-8 mission-text"
                    >
                        <div className="w-1.5 h-1.5 rounded-full bg-mars-primary animate-pulse shadow-[0_0_10px_#c1440e]" />
                        <span className="text-[10px] uppercase tracking-[0.5em] font-black text-white/60">// Phase 03 // Orbital Insertion</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-7xl md:text-[10rem] font-black mb-10 leading-[0.8] tracking-tighter uppercase text-white"
                    >
                        APPROACHING <span className="text-transparent bg-clip-text bg-gradient-to-b from-mars-primary to-mars-secondary drop-shadow-[0_0_40px_rgba(193,68,14,0.3)]">MARS</span>
                    </motion.h2>

                    <p className="text-mars-highlight/30 max-w-xl mx-auto text-xl font-medium leading-relaxed italic">
                        "Deceleration sequence confirmed. The fourth world finally fills the horizon as gravity begins its final claim."
                    </p>
                </div>

                {/* The Cinematic Interaction Stage */}
                <div className="relative w-full h-[700px] flex items-center justify-center">

                    {/* Interactive Mars Planet with Realistic depth */}
                    <motion.div
                        style={{
                            scale: marsScale,
                            opacity: marsOpacity,
                            y: marsY,
                            rotateX: marsRotateX,
                            rotateY: marsRotateY,
                            perspective: 1500
                        }}
                        className="relative z-20 group"
                    >
                        {/* The Sphere Background */}
                        <div
                            className="w-64 h-64 md:w-[600px] md:h-[600px] rounded-full relative overflow-hidden shadow-[inset_-70px_-70px_140px_rgba(0,0,0,0.95),inset_50px_50px_120px_rgba(193,68,14,0.06),0_0_180px_rgba(193,68,14,0.15)]"
                            style={{
                                background: "radial-gradient(circle at 35% 35%, #ff6b35 0%, #c1440e 30%, #4a1504 65%, #08080f 100%)",
                            }}
                        >
                            {/* Realistic Textures (Craters/Plains) */}
                            <motion.div
                                style={{
                                    x: useTransform(mouseX, [-0.5, 0.5], [-30, 30]),
                                    y: useTransform(mouseY, [-0.5, 0.5], [-30, 30])
                                }}
                                className="absolute inset-[-30%] opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay rotate-[25deg] scale-[2]"
                            />

                            {/* Shifting Atmosphere/Light scattering */}
                            <motion.div
                                style={{
                                    x: useTransform(mouseX, [-0.5, 0.5], [60, -60]),
                                    y: useTransform(mouseY, [-0.5, 0.5], [60, -60])
                                }}
                                className="absolute inset-0 bg-white/5 blur-[100px] rounded-full translate-x-1/4 -translate-y-1/4"
                            />

                            {/* Rim Lighting */}
                            <div className="absolute inset-0 rounded-full border border-mars-secondary/10 shadow-[inset_0_0_80px_rgba(193,68,14,0.1)] pointer-events-none" />
                        </div>

                        {/* Interactive Mars Hotspots placed over the sphere (not clipped by overflow) */}
                        <MarsHotspots />

                        {/* Target Sync HUD near Mars */}
                        <motion.div
                            style={{ x: hudParallaxX, y: hudParallaxY }}
                            className="absolute -right-32 top-1/4 hidden lg:block z-30"
                        >
                            <TargetSyncHUD />
                        </motion.div>
                    </motion.div>

                    {/* Trajectory Layer (Front Segments for Depth Illusion) */}
                    <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center mix-blend-screen opacity-50">
                        <TrajectorySVG progress={pathProgress} isBack={false} />
                    </div>

                    {/* Drifting Telemetry Clusters */}
                    <HUDClusters mouseX={mouseX} mouseY={mouseY} />

                    {/* Mission Status Panel Upgrade */}
                    <div className="absolute left-6 md:left-12 bottom-0 md:bottom-12 z-50">
                        <StatusDashboard mouseX={mouseX} mouseY={mouseY} />
                    </div>
                </div>

                {/* Subtle Dust & Parallax Haze */}
                <div className="absolute inset-0 z-10 pointer-events-none opacity-20">
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [0, -100, 0],
                                rotate: 360,
                                opacity: [0.1, 0.5, 0.1]
                            }}
                            transition={{ duration: 15 + Math.random() * 10, repeat: Infinity }}
                            className="absolute w-[2px] h-[2px] bg-mars-primary/50 rounded-full"
                            style={{ left: Math.random() * 100 + '%', top: Math.random() * 100 + '%' }}
                        />
                    ))}
                </div>
            </section >
        </SectionWrapper >
    );
};

// --- Sub-components for Approach Section ---

const MarsHotspots = () => {
    const spots = [
        { top: '25%', left: '75%', name: 'OLYMPUS MONS', fact: 'The largest planetary mountain in the solar system, standing 21km high.' },
        { top: '50%', left: '45%', name: 'JEZERO CRATER', fact: 'An ancient crater lake and prime target in the search for ancient microbial life.' },
        { top: '75%', left: '30%', name: 'VALLES MARINERIS', fact: 'A gargantuan canyon system stretching over 4,000km across the Martian equator.' }
    ];

    return (
        <div className="absolute inset-0 pointer-events-none z-30">
            {spots.map((spot, i) => (
                <div 
                    key={i} 
                    className="absolute group pointer-events-auto cursor-crosshair transform -translate-x-1/2 -translate-y-1/2"
                    style={{ top: spot.top, left: spot.left }}
                >
                    {/* Hotspot Pulsing Dot */}
                    <div className="relative flex items-center justify-center">
                        <motion.div 
                            animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                            className="absolute w-8 h-8 rounded-full border border-mars-primary/60 bg-mars-primary/20"
                        />
                        <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
                    </div>

                    {/* Interactive Tooltip popup on hover */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex flex-col items-center">
                        <div 
                            className="p-4 w-56 rounded-xl text-left glass-premium"
                            style={{ 
                                backgroundColor: 'rgba(0, 0, 0, 0.7)', 
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(193, 68, 14, 0.3)'
                            }}
                        >
                            <h4 className="text-[11px] font-black uppercase tracking-widest text-[#e8c49a] mb-2">{spot.name}</h4>
                            <p className="text-[10px] text-white/70 leading-relaxed font-medium">{spot.fact}</p>
                        </div>
                        {/* Connecting Line from tooltip to dot */}
                        <div className="w-px h-6 bg-gradient-to-b from-[#c1440e]/50 to-transparent" />
                    </div>
                </div>
            ))}
        </div>
    );
};

const TrajectorySVG = ({ progress, isBack }) => {
    return (
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" fill="none">
            <motion.path
                d="M -300 900 C 100 800 400 700 850 250"
                stroke="url(#orbitGradientMars)"
                strokeWidth={isBack ? "1" : "2"}
                strokeDasharray="15 25"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 5, ease: "easeOut" }}
            />
            {!isBack && (
                <motion.circle
                    r="8"
                    fill="#c1440e"
                    style={{ offsetPath: "path('M -300 900 C 100 800 400 700 850 250')", offsetDistance: useTransform(progress, [0, 1], ["0%", "100%"]) }}
                    className="shadow-[0_0_20px_#c1440e]"
                />
            )}
            <defs>
                <linearGradient id="orbitGradientMars" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="transparent" />
                    <stop offset="60%" stopColor="#c1440e" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#c1440e" />
                </linearGradient>
            </defs>

            {/* Orbital Rings around Mars position */}
            {!isBack && (
                <motion.circle
                    cx="850" cy="250" r="100"
                    stroke="#ff6b35" strokeWidth="0.5" strokeDasharray="5 5" opacity="0.1"
                />
            )}
        </svg>
    );
};

const TargetSyncHUD = () => (
    <div className="glass-premium p-6 rounded-[30px] space-y-4 min-w-[200px] border-mars-primary/10 shadow-[0_40px_80px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-4 bg-mars-primary/5 p-3 rounded-2xl border border-mars-primary/10">
            <div className="relative">
                <motion.div animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 border border-mars-primary rounded-full" />
                <div className="w-5 h-5 rounded-full border-2 border-mars-primary flex items-center justify-center p-1">
                    <div className="w-full h-full bg-mars-primary/50 rounded-full" />
                </div>
            </div>
            <span className="text-[11px] font-black uppercase text-mars-primary tracking-[0.3em]">Target sync</span>
        </div>
        <div className="space-y-2.5 pt-2">
            {[
                { l: "Entry Corridor", v: "SECURED", c: "text-green-400" },
                { l: "Time to E.I.", v: "04:15:22", c: "text-white/80" },
                { l: "Orbital Lock", v: "ACTIVE", c: "text-mars-secondary" }
            ].map((d, i) => (
                <div key={i} className="flex justify-between font-mono text-[10px] items-center">
                    <span className="text-white/20 uppercase font-black">{d.l}:</span>
                    <span className={`font-black uppercase tracking-tighter ${d.c} bg-white/5 px-2 py-0.5 rounded`}>{d.v}</span>
                </div>
            ))}
        </div>
    </div>
);

const HUDClusters = ({ mouseX, mouseY }) => {
    const x = useTransform(mouseX, [-0.5, 0.5], [-60, 60]);
    const y = useTransform(mouseY, [-0.5, 0.5], [-60, 60]);

    return (
        <motion.div style={{ x, y }} className="absolute inset-0 pointer-events-none hidden lg:block opacity-30 font-mono text-[9px] text-white/20">
            <div className="absolute top-1/4 left-1/4 space-y-2">
                <div className="flex items-center gap-2">
                    <div className="w-1 h-3 bg-mars-primary/40" />
                    <span>ENTRY_VECTOR_12.4'</span>
                </div>
                <div className="pl-3">ATTITUDE_PITCH: -0.04'</div>
                <div className="w-24 h-px bg-white/10" />
            </div>
            <div className="absolute bottom-1/4 right-1/4 text-right space-y-2">
                <div className="w-32 h-[0.5px] bg-white/20 ml-auto" />
                <div>SIGNAL_LATENCY: 04:12s</div>
                <div className="text-mars-secondary/60">EDL_WINDOW_OPEN: [08:22:45]</div>
            </div>
        </motion.div>
    );
};

const StatusDashboard = ({ mouseX, mouseY }) => {
    const x = useTransform(mouseX, [-0.5, 0.5], [-20, 20]);
    const y = useTransform(mouseY, [-0.5, 0.5], [-20, 20]);

    return (
        <motion.div
            style={{ x, y }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-premium p-10 rounded-[40px] border-white/5 space-y-8 backdrop-blur-3xl shadow-[0_50px_100px_rgba(0,0,0,0.7)] w-[340px] transition-all duration-700 hover:border-mars-primary/20"
        >
            <div className="space-y-6">
                {[
                    { label: "Distance to Apex", value: "11,842", unit: "KM" },
                    { label: "Approach Speed", value: "4.28", unit: "KM/S" },
                    { label: "Comm Signal", value: "DEGRADING", c: "text-mars-highlight" },
                    { label: "Atmospheric Sync", value: "INITIATING", c: "text-mars-primary" }
                ].map((item, i) => (
                    <div key={i} className="flex justify-between items-end group/item">
                        <div className="flex flex-col">
                            <span className="text-[10px] text-white/30 font-black uppercase tracking-[0.3em] group-hover/item:text-mars-primary/50 transition-colors">{item.label}</span>
                            <div className={`mt-1 font-mono font-black ${item.c || 'text-white/90'} transition-all group-hover/item:text-mars-primary`}>
                                <span className={item.c ? "text-xs tracking-tighter" : "text-2xl tracking-tighter"}>{item.value}</span>
                                {item.unit && <span className="text-[11px] text-white/20 ml-1.5 font-bold">{item.unit}</span>}
                            </div>
                        </div>
                        {i === 2 && <div className="w-4 h-4 rounded-full border border-mars-highlight/30 flex items-center justify-center p-1"><div className="w-full h-full bg-mars-highlight rounded-full animate-pulse" /></div>}
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

export default ApproachSection;
