import React, { createContext, useContext } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

const MouseContext = createContext(null);

export const MouseProvider = ({ children }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
    const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        mouseX.set((clientX / innerWidth) - 0.5);
        mouseY.set((clientY / innerHeight) - 0.5);
    };

    return (
        <MouseContext.Provider value={{ mouseX: springX, mouseY: springY }}>
            <div onMouseMove={handleMouseMove} className="min-h-screen">
                {children}
            </div>
        </MouseContext.Provider>
    );
};

export const useMouseParallax = () => {
    const context = useContext(MouseContext);
    if (!context) throw new Error('useMouseParallax must be used within MouseProvider');
    return context;
};
