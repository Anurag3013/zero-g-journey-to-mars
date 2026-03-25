import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
    const [statusIndex, setStatusIndex] = useState(0);

    const statuses = [
        "INITIALIZING NAVIGATION SYSTEMS...",
        "FUEL CELLS: 100%",
        "CREW STATUS: READY",
        "TRAJECTORY: CONFIRMED",
        "LAUNCH AUTHORIZED"
    ];

    useEffect(() => {
        // Complete loading after exactly 3.5s
        const timer = setTimeout(() => {
            onComplete();
        }, 3500);

        // Cycle through status messages every 600ms
        const sInterval = setInterval(() => {
            setStatusIndex(prev => Math.min(prev + 1, statuses.length - 1));
        }, 600);

        return () => {
            clearTimeout(timer);
            clearInterval(sInterval);
        };
    }, [onComplete]);

    return (
        <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08080f] pointer-events-none"
        >
            <div className="flex flex-col items-center">
                {/* SVG Mission Patch */}
                <div className="relative w-56 h-56 mb-12 flex items-center justify-center">
                    {/* Rotating Text Ring */}
                    <motion.svg
                        animate={{ rotate: 360 }}
                        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                        viewBox="0 0 200 200"
                        className="absolute inset-0 w-full h-full"
                    >
                        <path 
                            id="circlePath" 
                            fill="none" 
                            d="M 100, 100 m -80, 0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0" 
                        />
                        <text fill="#c1440e" fontSize="11" fontWeight="bold" letterSpacing="3">
                            <textPath href="#circlePath" startOffset="0" textLength="502">
                                VANGUARD-01 • MARS MISSION • 2025 • VANGUARD-01 • MARS MISSION • 2025 • 
                            </textPath>
                        </text>
                        {/* Outer Circle Outline */}
                        <circle cx="100" cy="100" r="95" fill="none" stroke="#ff6b35" strokeWidth="2" opacity="0.4" />
                        {/* Inner Circle Outline */}
                        <circle cx="100" cy="100" r="66" fill="none" stroke="#c1440e" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.6" />
                    </motion.svg>

                    {/* Inside Patch: Simple rocket SVG */}
                    <motion.div
                        animate={{ y: [-3, 3, -3] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                        className="relative z-10"
                    >
                        <svg width="48" height="64" viewBox="0 0 60 80" fill="none" stroke="#ff6b35" strokeWidth="3" strokeLinejoin="round">
                            {/* Rocket Body */}
                            <path d="M30 10 L45 35 L45 60 L30 70 L15 60 L15 35 Z" fill="#08080f" />
                            {/* Central Line */}
                            <path d="M30 10 L30 70" strokeOpacity="0.5" />
                            {/* Rocket Fins */}
                            <path d="M15 60 L5 75 L30 70 L55 75 L45 60" />
                            {/* Window */}
                            <circle cx="30" cy="35" r="5" />
                        </svg>
                    </motion.div>
                </div>

                {/* Typewriter Effect Text */}
                <div className="h-8 flex items-center justify-center overflow-hidden w-full max-w-lg">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={statusIndex}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="font-mono uppercase text-[#c1440e] text-[14px] tracking-[3px] text-center whitespace-nowrap"
                        >
                            {statuses[statusIndex]}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Progress Bar at bottom */}
            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[#1a0808]">
                <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 3.5, ease: "linear" }}
                    className="h-full bg-[#c1440e]"
                    style={{
                        boxShadow: '0 0 15px #c1440e'
                    }}
                />
            </div>
        </motion.div>
    );
};

export default LoadingScreen;
