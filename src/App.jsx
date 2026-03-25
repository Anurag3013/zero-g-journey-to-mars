import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import HeroSection from './components/HeroSection';
import LaunchSection from './components/LaunchSection';
import OrbitTransitionSection from './components/OrbitTransitionSection';
import ZeroGravitySection from './components/ZeroGravitySection';
import DeepSpaceTransitSection from './components/DeepSpaceTransitSection';
import MarsSection from './components/MarsSection';
import ApproachSection from './components/ApproachSection';
import ConclusionSection from './components/ConclusionSection';
import LoadingScreen from './components/LoadingScreen';
import GravityToggle from './components/GravityToggle';
import { MouseProvider } from './components/MouseContext';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [gravityMode, setGravityMode] = useState('zero'); // 'earth', 'zero', 'mars'
  const launchRef = useRef(null);

  const scrollToLaunch = () => {
    launchRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Optimize star generation to prevent re-renders
  const stars = useMemo(() => {
    return [...Array(60)].map((_, i) => ({
      id: i,
      size: Math.random() * 2 + 1 + 'px',
      top: Math.random() * 100 + '%',
      left: Math.random() * 100 + '%',
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 5
    }));
  }, []);

  return (
    <MouseProvider>
      <div className="relative selection:bg-mars-primary/30 selection:text-mars-highlight">
        <div className="grain-overlay" />
        <div className="vignette-overlay" />
        <AnimatePresence>
          {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
        </AnimatePresence>

        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            {/* Progress Bar */}
            <motion.div
              className="fixed top-0 left-0 right-0 h-1 bg-mars-primary origin-left z-50 shadow-[0_0_10px_rgba(193,68,14,0.8)]"
              style={{ scaleX }}
            />

            {/* Fixed Background */}
            <div className="space-bg" />

            {/* Content wrapper */}
            <main className="relative z-0">
              <HeroSection gravityMode={gravityMode} onIgnite={scrollToLaunch} />

              <div className="space-y-32 md:space-y-64 pb-32">
                <div ref={launchRef}>
                  <LaunchSection gravityMode={gravityMode} />
                </div>
                <OrbitTransitionSection gravityMode={gravityMode} />
                <ZeroGravitySection gravityMode={gravityMode} setGravityMode={setGravityMode} />
                <DeepSpaceTransitSection />
                <ApproachSection gravityMode={gravityMode} />
                <MarsSection gravityMode={gravityMode} />
                <ConclusionSection />
              </div>
            </main>

            {/* Optimized Stars Layer */}
            <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
              {stars.map((star) => (
                <motion.div
                  key={star.id}
                  animate={{
                    opacity: [0.1, 0.7, 0.1],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{
                    duration: star.duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: star.delay
                  }}
                  className="star bg-white"
                  style={{
                    width: star.size,
                    height: star.size,
                    top: star.top,
                    left: star.left,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </MouseProvider>
  );
}

export default App;
