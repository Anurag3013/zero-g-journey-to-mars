import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionWrapper from './SectionWrapper';

const DeepSpaceTransitSection = () => {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });

    return (
        <SectionWrapper>
            {/* We use negative margins (my-[-150px] or similar) to consume the space-y-64 gap set in App.jsx,
                making this section exactly 80vh without adding more huge gaps. */}
            <section 
                ref={containerRef} 
                className="relative w-full h-[80vh] max-h-[800px] flex flex-col items-center justify-center overflow-hidden -my-16 md:-my-32"
            >
                {/* 15-20 Drifting Particle Dots */}
                <div className="absolute inset-0 pointer-events-none z-0">
                    {[...Array(20)].map((_, i) => {
                        // Generate random drift directions
                        const driftX = (Math.random() - 0.5) * 200;
                        const driftY = (Math.random() - 0.5) * 200;
                        return (
                            <motion.div
                                key={i}
                                animate={{
                                    x: [0, driftX, 0],
                                    y: [0, driftY, 0],
                                    opacity: [0.1, 0.4, 0.1]
                                }}
                                transition={{
                                    duration: 15 + Math.random() * 15,
                                    repeat: Infinity,
                                    ease: "linear"
                                }}
                                className="absolute bg-white rounded-full"
                                style={{
                                    width: Math.random() * 2 + 1 + 'px',
                                    height: Math.random() * 2 + 1 + 'px',
                                    left: Math.random() * 100 + '%',
                                    top: Math.random() * 100 + '%',
                                    opacity: 0.3
                                }}
                            />
                        );
                    })}
                </div>

                {/* Center Content */}
                <div className="text-center relative z-10 w-full max-w-4xl px-6">
                    <motion.h2 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="font-black tracking-tighter uppercase whitespace-nowrap mb-6 flex items-center justify-center gap-4 md:gap-8"
                        style={{ fontSize: 'clamp(32px, 6vw, 80px)' }}
                    >
                        <span className="text-white">DAY 087</span>
                        <span className="text-[#c1440e]">→ DAY 259</span>
                    </motion.h2>

                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="font-mono text-[12px] uppercase text-white tracking-[4px] opacity-40 mb-20"
                    >
                        DEEP SPACE TRANSIT IN PROGRESS
                    </motion.div>

                    {/* Horizontal Timeline Bar */}
                    <div className="relative w-full mt-10 px-2 max-w-5xl mx-auto">
                        {/* Background Bar */}
                        <div className="w-full h-[2px] bg-[#1a1a1a] rounded-full absolute top-1/2 -translate-y-1/2 left-0" />
                        
                        {/* Animated Filled Bar */}
                        <div className="absolute top-1/2 -translate-y-1/2 h-[2px] bg-[#c1440e] left-0 rounded-full"
                             style={{
                                 width: isInView ? '100%' : '33%',
                                 transition: 'width 3s cubic-bezier(0.4, 0, 0.2, 1)',
                                 boxShadow: '0 0 15px rgba(193, 68, 14, 0.8)'
                             }}
                        />

                        {/* Dot Markers & Labels */}
                        <div className="translate-y-[-50%] relative flex justify-between w-full z-20">
                            {[
                                { pos: '0%', label: 'T+0' },
                                { pos: '25%', label: 'DAY 65' },
                                { pos: '50%', label: 'DAY 130' },
                                { pos: '75%', label: 'DAY 194' },
                                { pos: '100%', label: 'DAY 259' }
                            ].map((marker, i) => (
                                <div key={i} className="flex flex-col items-center relative" style={{ width: 0 }}>
                                    <div className="w-2.5 h-2.5 rounded-full bg-white border-2 border-black z-10" />
                                    <span className="absolute top-6 font-mono text-[10px] text-gray-500 whitespace-nowrap flex justify-center w-20 text-center -ml-10">
                                        {marker.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </SectionWrapper>
    );
};

export default DeepSpaceTransitSection;
