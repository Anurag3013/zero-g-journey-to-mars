import React, { useRef, useState } from 'react';
import { motion, useTransform, useScroll } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import GravityToggle from './GravityToggle';
import { useMouseParallax } from './MouseContext';

/* ─── Tab Data ──────────────────────────────────────── */
const tabData = {
    earth: [
        { title: 'GRAVITY PULL', body: '9.8 m/s² keeps everything anchored to the ground.' },
        { title: 'DENSE ATMOSPHERE', body: '78% nitrogen, 21% oxygen. Every breath is effortless.' },
        { title: 'STABLE HORIZON', body: 'Up is always up. Down is always down. Simple.' }
    ],
    zerog: [
        { title: 'WEIGHTLESS MOTION', body: 'A single push carries you indefinitely.' },
        { title: 'NO UP OR DOWN', body: 'Orientation is a choice, not a law.' },
        { title: 'FLOATING LOGISTICS', body: 'Everything must be secured. Nothing stays still.' }
    ],
    mars: [
        { title: 'LOW GRAVITY', body: '3.72 m/s² — you weigh 62% less than on Earth.' },
        { title: 'THIN ATMOSPHERE', body: '95% CO₂. Unbreathable outside. Suits required.' },
        { title: 'DUST STORMS', body: 'Global storms lasting months, blocking all sunlight.' }
    ]
};

const TABS = [
    { key: 'earth', label: 'EARTH' },
    { key: 'zerog', label: 'ZERO G' },
    { key: 'mars', label: 'MARS' }
];

/* ─── SVG Icons ─────────────────────────────────────── */
const RocketSVG = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="#c1440e" strokeWidth="2" strokeLinecap="round" style={{ width: '100%', height: '100%' }}>
        <path d="M12 2C12 2 8 6 8 12h8c0-6-4-10-4-10z" />
        <path d="M8 12l-2 6h12l-2-6" />
        <circle cx="12" cy="8" r="1.5" fill="#c1440e" />
    </svg>
);

const ArrowsSVG = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="#c1440e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
        <path d="M12 2l-3 4h6l-3-4z" />
        <path d="M12 22l-3-4h6l-3 4z" />
        <line x1="12" y1="6" x2="12" y2="18" />
        <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
);

const BoxSVG = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="#c1440e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
        <rect x="4" y="8" width="16" height="12" rx="2" />
        <path d="M4 10l8-6 8 6" />
        <line x1="12" y1="4" x2="12" y2="20" />
        <line x1="4" y1="14" x2="20" y2="14" />
    </svg>
);

const GravitySVG = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="#c1440e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
        <line x1="12" y1="2" x2="12" y2="16" />
        <path d="M8 12l4 4 4-4" />
        <line x1="4" y1="20" x2="20" y2="20" />
    </svg>
);

const CloudSVG = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="#c1440e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
        <path d="M18 10a6 6 0 0 0-11.8-1.3A4 4 0 1 0 6 17h12a4 4 0 0 0 0-8z" />
    </svg>
);

const HorizonSVG = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="#c1440e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M4 8l8 4 8-4" />
        <line x1="2" y1="20" x2="22" y2="20" />
    </svg>
);

const BounceSVG = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="#c1440e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
        <circle cx="12" cy="6" r="3" />
        <path d="M12 9v4" />
        <path d="M8 18c0-2.2 1.8-4 4-4s4 1.8 4 4" />
        <line x1="4" y1="22" x2="20" y2="22" />
    </svg>
);

const MaskSVG = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="#c1440e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
        <path d="M12 2C7 2 3 6 3 11v2c0 5 4 9 9 9s9-4 9-9v-2c0-5-4-9-9-9z" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
);

const StormSVG = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="#c1440e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
        <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H22M5 12h14" />
    </svg>
);

const tabIcons = {
    earth: [<GravitySVG />, <CloudSVG />, <HorizonSVG />],
    zerog: [<RocketSVG />, <ArrowsSVG />, <BoxSVG />],
    mars:  [<BounceSVG />, <MaskSVG />, <StormSVG />]
};

const PARTICLES = [
    { top: '15%', left: '8%',  dur: '6s', delay: '0s'   },
    { top: '70%', left: '18%', dur: '8s', delay: '1s'   },
    { top: '30%', left: '75%', dur: '7s', delay: '2s'   },
    { top: '80%', left: '85%', dur: '9s', delay: '0.5s' },
    { top: '50%', left: '40%', dur: '6s', delay: '3s'   },
    { top: '20%', left: '55%', dur: '8s', delay: '1.5s' },
    { top: '90%', left: '30%', dur: '7s', delay: '2.5s' },
    { top: '40%', left: '92%', dur: '9s', delay: '0.8s' }
];

/* ─── Component ─────────────────────────────────────── */
const ZeroGravitySection = ({ gravityMode, setGravityMode }) => {
    const containerRef = useRef(null);
    const { mouseX, mouseY } = useMouseParallax();
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    });

    const [activeTab, setActiveTab] = useState('zerog');

    const getGravityMultiplier = () => {
        switch (gravityMode) {
            case 'earth': return 0.2;
            case 'zero':  return 1.5;
            case 'mars':  return 0.6;
            default:      return 1;
        }
    };

    const multiplier = getGravityMultiplier();

    return (
        <SectionWrapper>
            {/* ── Scoped styles (zg- prefix, cannot leak) ── */}
            <style>{`
              .zg-card {
                background: rgba(255,255,255,0.04);
                border: 1px solid rgba(255,255,255,0.08);
                border-radius: 12px;
                padding: 20px;
                display: flex;
                flex-direction: row;
                align-items: flex-start;
                gap: 14px;
                cursor: default;
                transition: transform 0.3s ease,
                            border-color 0.3s ease,
                            box-shadow 0.3s ease;
                opacity: 0;
                animation: zgCardIn 0.4s ease forwards;
              }
              .zg-card:hover {
                transform: translateY(-4px);
                border-color: rgba(193,68,14,0.45);
                box-shadow: 0 8px 28px rgba(193,68,14,0.12);
              }
              .zg-card:nth-child(1) { animation-delay: 0ms; }
              .zg-card:nth-child(2) { animation-delay: 130ms; }
              .zg-card:nth-child(3) { animation-delay: 260ms; }

              @keyframes zgCardIn {
                from { opacity: 0; transform: translateX(24px); }
                to   { opacity: 1; transform: translateX(0); }
              }

              .zg-icon {
                width: 36px;
                height: 36px;
                min-width: 36px;
                background: rgba(193,68,14,0.12);
                border: 1px solid rgba(193,68,14,0.25);
                border-radius: 8px;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
                padding: 7px;
                box-sizing: border-box;
                transition: background 0.3s ease, box-shadow 0.3s ease;
              }
              .zg-card:hover .zg-icon {
                background: rgba(193,68,14,0.25);
                box-shadow: 0 0 12px rgba(193,68,14,0.35);
              }

              .zg-title {
                font-family: monospace;
                font-size: 11px;
                letter-spacing: 3px;
                color: white;
                font-weight: 600;
                text-transform: uppercase;
                margin: 0 0 6px 0;
              }
              .zg-body {
                font-size: 13px;
                color: rgba(255,255,255,0.5);
                line-height: 1.5;
                margin: 0;
              }

              .zg-tab {
                font-family: monospace;
                font-size: 11px;
                letter-spacing: 2px;
                font-weight: 700;
                padding: 8px 18px;
                border-radius: 8px;
                border: none;
                cursor: pointer;
                text-transform: uppercase;
                background: transparent;
                color: rgba(255,255,255,0.4);
                transition: background 0.3s ease,
                            color 0.3s ease,
                            box-shadow 0.3s ease;
              }
              .zg-tab.active {
                background: #c1440e !important;
                color: white !important;
                box-shadow: 0 0 16px rgba(193,68,14,0.35);
              }
              .zg-tab:not(.active):hover {
                color: white !important;
              }

              @keyframes zgParticleDrift {
                0%,100% { transform: translate(0,0);      opacity: 0.3; }
                33%     { transform: translate(6px,-8px);  opacity: 0.6; }
                66%     { transform: translate(-4px,5px);  opacity: 0.2; }
              }
              .zg-particle {
                position: absolute;
                width: 2px;
                height: 2px;
                border-radius: 50%;
                background: rgba(193,68,14,0.5);
                pointer-events: none;
                animation: zgParticleDrift var(--dur,7s) ease-in-out
                           infinite var(--delay,0s);
              }
            `}</style>

            <section
                ref={containerRef}
                style={{ position: 'relative', overflow: 'hidden' }}
                className="py-24 px-6 md:px-12 max-w-7xl mx-auto min-h-[1000px] flex items-center"
            >
                {/* Particles */}
                <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
                    {PARTICLES.map((p, i) => (
                        <div
                            key={i}
                            className="zg-particle"
                            style={{ top: p.top, left: p.left, '--dur': p.dur, '--delay': p.delay }}
                        />
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center w-full relative z-10">

                    {/* Left Column */}
                    <div className="order-2 lg:order-1">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-mars-primary/10 border border-mars-primary/20 mb-8 mission-text"
                        >
                            <div className="w-1.5 h-1.5 rounded-full bg-mars-secondary animate-pulse" />
                            <span className="text-[10px] uppercase tracking-[0.4em] font-black text-mars-secondary">Mission Phase 02 // Weightlessness</span>
                        </motion.div>

                        <h2 className="text-6xl md:text-9xl font-black mb-10 leading-[0.8] tracking-tighter uppercase">
                            ENTER <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-mars-secondary to-mars-highlight drop-shadow-[0_0_30px_rgba(255,107,53,0.3)]">ZERO G</span>
                        </h2>

                        <p className="text-xl text-mars-highlight/40 mb-12 max-w-lg leading-relaxed font-medium italic">
                            "Earth's pull is finally gone. The journey becomes weightless, silent, and infinitely free."
                        </p>

                        <div className="space-y-8">
                            <GravityToggle mode={gravityMode} setMode={setGravityMode} isInline={true} />
                            <div className="flex items-center gap-3">
                                <motion.div
                                    animate={{ width: [10, 40, 10] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="h-[1px] bg-mars-primary/40"
                                />
                                <span className="text-[10px] uppercase tracking-[0.4em] text-mars-primary/40 font-black">
                                    Simulate Physics Variance
                                </span>
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            className="mt-16 flex items-center gap-4 px-5 py-2.5 rounded-xl border border-white/5 bg-white/5 backdrop-blur-3xl w-fit shadow-2xl"
                        >
                            <div className="relative">
                                <motion.div
                                    animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="absolute inset-0 bg-mars-primary rounded-full"
                                />
                                <div className="relative w-2.5 h-2.5 rounded-full bg-mars-primary shadow-[0_0_10px_#c1440e]" />
                            </div>
                            <span className="text-[9px] uppercase tracking-[0.4em] font-black text-mars-secondary/80">Active Environment: Micro-Gravity</span>
                        </motion.div>
                    </div>

                    {/* Right Column: Tabbed Cards */}
                    <div className="order-1 lg:order-2 flex flex-col gap-6">

                        {/* Tab Buttons */}
                        <div style={{ display: 'flex', gap: '8px', padding: '4px', background: 'rgba(255,255,255,0.04)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)', width: 'fit-content' }}>
                            {TABS.map(({ key, label }) => (
                                <button
                                    key={key}
                                    onClick={() => setActiveTab(key)}
                                    className={`zg-tab${activeTab === key ? ' active' : ''}`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>

                        {/* Cards — key forces remount on tab switch to replay animation */}
                        <div key={activeTab} style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '340px' }}>
                            {tabData[activeTab].map((card, i) => (
                                <div key={i} className="zg-card">
                                    <div className="zg-icon">
                                        {tabIcons[activeTab][i]}
                                    </div>
                                    <div>
                                        <p className="zg-title">{card.title}</p>
                                        <p className="zg-body">{card.body}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Ambient Depth Micro-Particles */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 z-0">
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                y: [0, -100 * multiplier, 0],
                                x: [0, (i % 2 === 0 ? 50 : -50) * multiplier, 0],
                                rotate: 360,
                                opacity: [0.1, 0.5, 0.1]
                            }}
                            transition={{ duration: 10 + Math.random() * 10, repeat: Infinity }}
                            className="absolute bg-mars-secondary/40"
                            style={{
                                width: Math.random() * 2 + 1 + 'px',
                                height: Math.random() * 2 + 1 + 'px',
                                left: Math.random() * 100 + '%',
                                top: Math.random() * 100 + '%',
                                borderRadius: i % 2 === 0 ? '50%' : '0%'
                            }}
                        />
                    ))}
                </div>
            </section>
        </SectionWrapper>
    );
};

export default ZeroGravitySection;
