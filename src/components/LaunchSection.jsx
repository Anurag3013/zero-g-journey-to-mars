import React, { useEffect, useRef, useState } from 'react';
import { motion, useTransform, useScroll, useInView, animate } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionWrapper from './SectionWrapper';
import { useMouseParallax } from './MouseContext';

gsap.registerPlugin(ScrollTrigger);

const LaunchSection = ({ gravityMode }) => {
    const sectionRef = useRef(null);
    const rocketScrollRef = useRef(null);
    const containerRef = useRef(null);
    const cardsRef = useRef([]);

    // Counter Refs
    const counterRef = useRef(null);
    const isInView = useInView(counterRef, { once: true, margin: "-100px" });
    const [altitude, setAltitude] = useState(0);

    const { mouseX, mouseY } = useMouseParallax();
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    // Parallax Transforms
    const rocketParallaxX = useTransform(mouseX, [-0.5, 0.5], [-20, 20]);
    const rocketParallaxY = useTransform(mouseY, [-0.5, 0.5], [-10, 10]);
    const hudParallaxX = useTransform(mouseX, [-0.5, 0.5], [15, -15]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(rocketScrollRef.current, {
                y: -150,
                rotate: -1.5,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1.5
                }
            });

            gsap.from(cardsRef.current, {
                y: 60,
                opacity: 0,
                scale: 0.95,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        if (isInView) {
            animate(0, 835, {
                duration: 3.5,
                ease: "circOut",
                onUpdate: (latest) => setAltitude(Math.floor(latest))
            });
        }
    }, [isInView]);

    return (
        <SectionWrapper>
            <section ref={sectionRef} className="py-48 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden flex flex-col min-h-screen">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center flex-1">
                    {/* Left Side: Content */}
                    <div className="relative z-10">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mars-primary/10 border border-mars-primary/20 mb-6 mission-text"
                        >
                            <div className="w-1.5 h-1.5 rounded-full bg-mars-secondary animate-pulse" />
                            <span className="text-[10px] uppercase tracking-[0.3em] font-black text-mars-secondary">Mission Phase 01 // Orbital Launch</span>
                        </motion.div>

                        <h2 className="text-6xl md:text-9xl font-black mb-10 leading-[0.8] tracking-tighter uppercase">
                            LAUNCH <br />
                            <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">EARTH</span>
                        </h2>

                        <p className="text-xl text-mars-highlight/40 mb-20 max-w-lg leading-relaxed font-medium italic">
                            "Ignition confirmed. Every bridge to the home world is being burned as we climb through the thinning sky."
                        </p>

                        <motion.div style={{ x: hudParallaxX }} className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                            <StatusCard
                                ref={el => cardsRef.current[0] = el}
                                label="Engine Core"
                                value="IGNITED"
                                color="text-mars-highlight"
                            />
                            <StatusCard
                                ref={el => cardsRef.current[1] = el}
                                label="Exit Vector"
                                value="12.4' N"
                            />
                            <StatusCard
                                ref={el => cardsRef.current[2] = el}
                                label="Load Factor"
                                value="3.2 G"
                                color="text-mars-secondary"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 1 }}
                            className="mt-12 flex items-center gap-6"
                        >
                            <div className="flex gap-1.5">
                                {[...Array(4)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        animate={{ height: [4, 12, 4], backgroundColor: i === 0 ? "#ff6b35" : "#c1440e" }}
                                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                                        className="w-1 bg-mars-primary rounded-full opacity-40"
                                    />
                                ))}
                            </div>
                            <span className="text-[10px] font-black text-mars-secondary/50 uppercase tracking-[0.4em]">Propulsion Sustained</span>
                        </motion.div>
                    </div>

                    {/* Right Side: Rocket Visual */}
                    <motion.div
                        style={{ x: rocketParallaxX, y: rocketParallaxY }}
                        className="relative aspect-[4/5] flex items-center justify-center p-4"
                    >
                        <div className="w-full h-full flex items-center justify-center relative">
                            {/* Mission Status Chips */}
                            <div className="absolute top-10 left-0 flex flex-col gap-2 z-50">
                                <StatusChip label="Fuel" value="Ready" active={true} />
                                <StatusChip label="Guidance" value="Locked" active={true} />
                                <StatusChip label="Window" value="Open" active={true} />
                            </div>

                            {/* Rocket Main Scroll Container & Hover wrapper */}
                            <div ref={rocketScrollRef} className="relative z-20">
                                <motion.div
                                    animate={{ y: [-3, 3, -3] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                    className="flex flex-col items-center"
                                >
                                    {/* Detailed Capsule / Cockpit Window */}
                                    <div className="w-16 h-14 bg-gradient-to-b from-slate-100 via-slate-300 to-slate-500 rounded-t-[45px] relative z-30 shadow-2xl border-x border-white/20">
                                        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-4 bg-slate-900/80 rounded-sm border border-mars-primary/20 overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-br from-mars-primary/30 to-transparent" />
                                        </div>
                                        <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1 h-3 bg-mars-secondary/40 rounded-full blur-[2px]" />
                                    </div>

                                    {/* Multi-Stage Body with Mechanical Lines */}
                                    <div className="w-20 h-48 bg-gradient-to-r from-slate-300 via-white to-slate-300 relative z-20 flex flex-col items-center justify-between py-6 border-x border-slate-400/20">
                                        <div className="absolute top-1/3 w-full h-[1px] bg-slate-950/10 shadow-[0_1px_0_rgba(255,255,255,0.1)]" />
                                        <div className="absolute top-2/3 w-full h-[1px] bg-slate-950/10 shadow-[0_1px_0_rgba(255,255,255,0.1)]" />

                                        <div className="w-9 h-9 rounded-full border-2 border-slate-400/20 flex items-center justify-center bg-slate-100/50">
                                            <div className="w-5 h-5 rounded-full bg-mars-primary/10 animate-pulse" />
                                        </div>
                                        <div className="text-[11px] font-black tracking-[0.6em] text-slate-950 rotate-90 mb-4 opacity-50 select-none">VANGUARD-01</div>
                                    </div>

                                    {/* Aero Fins with Texture */}
                                    <div className="absolute -left-12 bottom-6 w-14 h-28 bg-gradient-to-br from-slate-300 to-slate-500 rounded-bl-[60px] rounded-tr-[5px] z-10 border-l border-white/30" />
                                    <div className="absolute -right-12 bottom-6 w-14 h-28 bg-gradient-to-bl from-slate-300 to-slate-500 rounded-br-[60px] rounded-tl-[5px] z-10 border-r border-white/30" />

                                    {/* High-Fidelity Engine System */}
                                    <div className="w-18 h-10 bg-slate-800 rounded-t-lg relative z-10 border-b-4 border-slate-950">
                                        {/* Engine Particles Exhaust CSS Keyframe emulation */}
                                        {[...Array(10)].map((_, i) => (
                                            <motion.div
                                                key={`exhaust-${i}`}
                                                animate={{
                                                    y: [0, 60],
                                                    opacity: [1, 0]
                                                }}
                                                transition={{
                                                    duration: 0.4 + Math.random() * 0.4,
                                                    repeat: Infinity,
                                                    delay: Math.random() * 0.5,
                                                    ease: "easeOut"
                                                }}
                                                className="absolute top-10 w-2 h-2 rounded-full"
                                                style={{
                                                    left: '50%',
                                                    x: (Math.random() - 0.5) * 24 - 4,
                                                    backgroundColor: Math.random() > 0.5 ? '#facc15' : '#fb923c',
                                                    boxShadow: '0 0 10px #f97316'
                                                }}
                                            />
                                        ))}

                                        {/* Primary Core Flame */}
                                        <motion.div
                                            animate={{
                                                scaleX: [1, 1.1, 1],
                                                scaleY: [1, 1.4, 1],
                                                opacity: [0.9, 1, 0.9],
                                            }}
                                            transition={{ duration: 0.08, repeat: Infinity }}
                                            className="absolute top-full left-1/2 -translate-x-1/2 w-10 h-56 bg-gradient-to-b from-white via-orange-400 to-transparent blur-sm origin-top rounded-full z-1 shadow-[0_0_30px_#fb923c]"
                                        />

                                        {/* Volumetric Smoke Haze / Exhaust Bloom - Stabilized */}
                                        <motion.div
                                            animate={{
                                                scale: [1, 1.4, 1.1],
                                                opacity: [0.15, 0.4, 0.15],
                                                y: [0, 15, 0]
                                            }}
                                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                            className="absolute top-full left-1/2 -translate-x-1/2 w-56 h-96 bg-gradient-to-b from-orange-400/20 via-mars-primary/5 to-transparent blur-[120px] origin-top rounded-full"
                                        />
                                        <motion.div
                                            animate={{ opacity: [0.1, 0.3, 0.1] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="absolute top-full left-1/2 -translate-x-1/2 w-32 h-64 bg-white/5 blur-[80px] origin-top rounded-full z-0"
                                        />

                                        {/* Engine Sparks / Embers */}
                                        {[...Array(6)].map((_, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ x: 0, y: 0, opacity: 0 }}
                                                animate={{
                                                    x: (Math.random() - 0.5) * 60,
                                                    y: [0, 150 + Math.random() * 100],
                                                    opacity: [0, 1, 0],
                                                    scale: [0, 1, 0]
                                                }}
                                                transition={{
                                                    duration: 0.8 + Math.random(),
                                                    repeat: Infinity,
                                                    delay: i * 0.2
                                                }}
                                                className="absolute top-full left-1/2 w-1 h-1 bg-orange-300 rounded-full shadow-[0_0_10px_#fdba74]"
                                            />
                                        ))}
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Orbital Departure Section */}
                <div 
                    ref={counterRef} 
                    className="w-full min-h-[100vh] relative flex mt-32 border-t border-transparent"
                    style={{ background: 'radial-gradient(circle at center, rgba(193,68,14,0.05) 0%, black 70%)' }}
                >
                    {/* Faint Earth SVG */}
                    <svg 
                        className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] opacity-15 pointer-events-none" 
                        viewBox="0 0 100 100"
                    >
                        <circle cx="50" cy="50" r="50" fill="#64748b" />
                    </svg>

                    {/* Section Title */}
                    <div className="absolute top-12 left-1/2 -translate-x-1/2 text-white font-mono text-[13px] tracking-[6px] opacity-50 z-10 uppercase">
                        ORBITAL DEPARTURE
                    </div>

                    {/* Stat Cards Container at Top-Left */}
                    <div className="relative z-10 w-full p-8 md:p-16 pt-32">
                        {/* 2x2 Grid of Stat Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-fit">
                            {/* Card 1: CURRENT ELEVATION */}
                            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(193,68,14,0.25)', borderRadius: '12px', padding: '24px', fontFamily: 'monospace' }} className="flex flex-col gap-1 w-full md:w-[320px]">
                                <div style={{ fontSize: '11px', letterSpacing: '3px', color: '#c1440e', textTransform: 'uppercase' }}>CURRENT ELEVATION</div>
                                <div style={{ fontSize: '48px', color: 'white', fontWeight: '700', lineHeight: 1.1 }}>{altitude} <span style={{ fontSize: '16px', color: '#c1440e', fontWeight: 'normal' }}>KM</span></div>
                            </div>
                            {/* Card 2: VELOCITY */}
                            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(193,68,14,0.25)', borderRadius: '12px', padding: '24px', fontFamily: 'monospace' }} className="flex flex-col gap-1 w-full md:w-[320px]">
                                <div style={{ fontSize: '11px', letterSpacing: '3px', color: '#c1440e', textTransform: 'uppercase' }}>VELOCITY</div>
                                <div style={{ fontSize: '48px', color: 'white', fontWeight: '700', lineHeight: 1.1 }}>9.4 <span style={{ fontSize: '16px', color: '#c1440e', fontWeight: 'normal' }}>KM/S</span></div>
                            </div>
                            {/* Card 3: G-FORCE */}
                            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(193,68,14,0.25)', borderRadius: '12px', padding: '24px', fontFamily: 'monospace' }} className="flex flex-col gap-1 w-full md:w-[320px]">
                                <div style={{ fontSize: '11px', letterSpacing: '3px', color: '#c1440e', textTransform: 'uppercase' }}>G-FORCE</div>
                                <div style={{ fontSize: '48px', color: 'white', fontWeight: '700', lineHeight: 1.1 }}>0.3 <span style={{ fontSize: '16px', color: '#c1440e', fontWeight: 'normal' }}>G</span></div>
                            </div>
                            {/* Card 4: ATMOSPHERE */}
                            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(193,68,14,0.25)', borderRadius: '12px', padding: '24px', fontFamily: 'monospace' }} className="flex flex-col gap-1 w-full md:w-[320px]">
                                <div style={{ fontSize: '11px', letterSpacing: '3px', color: '#c1440e', textTransform: 'uppercase' }}>ATMOSPHERE</div>
                                <div style={{ fontSize: '48px', color: 'white', fontWeight: '700', lineHeight: 1.1 }}>CLEARED</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </SectionWrapper>
    );
};

const StatusCard = React.forwardRef(({ label, value, color }, ref) => (
    <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        whileHover={{
            y: -12,
            scale: 1.05,
            backgroundColor: "rgba(255,255,255,0.03)",
            borderColor: "rgba(193,68,14,0.3)"
        }}
        className="glass-premium p-8 text-left border-white/5 transition-all duration-700 group cursor-crosshair h-full relative overflow-hidden"
    >
        <div className="flex items-center justify-between mb-6">
            <div className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-black group-hover:text-mars-secondary transition-colors">
                {label}
            </div>
            <div className={`w-1.5 h-1.5 rounded-full ${color ? 'bg-orange-500 shadow-[0_0_12px_#f97316]' : 'bg-mars-primary shadow-[0_0_12px_#c1440e]'} animate-pulse`} />
        </div>
        <div className={`text-3xl font-black tracking-tighter ${color || 'text-white/90'} group-hover:scale-110 origin-left transition-transform duration-500`}>
            {value}
        </div>

        {/* Animated Data Line */}
        <div className="w-full h-[2px] bg-white/5 mt-8 relative overflow-hidden">
            <motion.div
                animate={{
                    x: ['-100%', '100%']
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                    delay: Math.random() * 2
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-mars-primary/40 to-transparent"
            />
        </div>

        {/* Dynamic Detail Overlay on Hover */}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-mars-primary/0 group-hover:bg-mars-primary/40 transition-colors duration-500" />
    </motion.div>
));

const StatusChip = ({ label, value, active }) => (
    <div className="flex items-center gap-4 glass-premium px-5 py-3 border-white/5 shadow-2xl w-fit transition-all duration-300 hover:border-mars-primary/20">
        <div className={`w-2 h-2 rounded-full ${active ? 'bg-mars-highlight shadow-[0_0_10px_#e8c49a]' : 'bg-slate-500'}`} />
        <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/20 font-black">{label}</span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-white/90 font-black">{value}</span>
        </div>
    </div>
);

export default LaunchSection;
