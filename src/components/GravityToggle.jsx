import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GravityToggle = ({ mode, setMode, isInline = false }) => {
    const modes = [
        { id: 'earth', label: 'Earth', icon: '🌍', color: '#10b981' }, // Green
        { id: 'zero', label: 'Zero G', icon: '🌌', color: '#ff6b35' },  // Orange
        { id: 'mars', label: 'Mars', icon: '🔴', color: '#ef4444' }    // Red
    ];

    const activeColor = modes.find(m => m.id === mode)?.color || '#ff6b35';

    const containerClasses = isInline
        ? "relative z-10"
        : "fixed bottom-8 left-1/2 -translate-x-1/2 z-50";

    return (
        <div className={containerClasses}>
            <motion.div
                initial={isInline ? { opacity: 0 } : { y: 100, opacity: 0 }}
                animate={isInline ? { opacity: 1 } : { y: 0, opacity: 1 }}
                transition={{ delay: 0.5, type: "spring", damping: 20 }}
                className="glass p-1.5 flex gap-1 rounded-full border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl relative"
            >
                {/* Active Glow Backdrop */}
                <motion.div
                    animate={{
                        boxShadow: `0 0 40px ${activeColor}33`,
                        borderColor: `${activeColor}44`
                    }}
                    className="absolute inset-0 rounded-full border transition-colors duration-500 pointer-events-none"
                />

                {modes.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setMode(item.id)}
                        className={`relative px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 z-10 ${mode === item.id ? 'text-white' : 'text-white/40 hover:text-white/60'
                            }`}
                    >
                        <AnimatePresence>
                            {mode === item.id && (
                                <motion.div
                                    layoutId="active-bg"
                                    className="absolute inset-0 rounded-full -z-10"
                                    style={{ backgroundColor: item.color }}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                />
                            )}
                        </AnimatePresence>
                        <span className="text-base">{item.icon}</span>
                        <span className="hidden sm:inline">{item.label}</span>
                    </button>
                ))}
            </motion.div>
        </div>
    );
};


export default GravityToggle;

