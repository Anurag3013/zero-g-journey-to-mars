import React, { useEffect, useRef } from 'react';
import { motion, useTransform, useScroll } from 'framer-motion';
import { useMouseParallax } from './MouseContext';

const HeroSection = () => {
  const { mouseX, mouseY } = useMouseParallax();
  const { scrollYProgress } = useScroll();
  const canvasRef = useRef(null);

  // Parallax transforms for background elements
  const glowX = useTransform(mouseX, [-0.5, 0.5], [-50, 50]);
  const glowY = useTransform(mouseY, [-0.5, 0.5], [-50, 50]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let stars = [];
    const numStars = 150;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    };

    const initStars = () => {
      stars = [];
      for (let i = 0; i < numStars; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 1.5 + 0.5,
          alpha: Math.random(),
          velocityAlpha: (Math.random() - 0.5) * 0.02
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.fill();

        star.alpha += star.velocityAlpha;
        if (star.alpha <= 0.1 || star.alpha >= 1) {
          star.velocityAlpha = -star.velocityAlpha;
        }
      });
      requestAnimationFrame(animate);
    };

    // Use ResizeObserver for more reliable canvas resizing during window mount/unmount scenarios
    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleIgnite = () => {
    // Screen flash white effect
    const flash = document.createElement('div');
    flash.style.position = 'fixed';
    flash.style.inset = '0';
    flash.style.backgroundColor = 'white';
    flash.style.zIndex = '9999';
    flash.style.opacity = '0';
    flash.style.transition = 'opacity 0.2s';
    flash.style.pointerEvents = 'none';
    document.body.appendChild(flash);

    setTimeout(() => {
      flash.style.opacity = '1';
    }, 10);

    setTimeout(() => {
      flash.style.opacity = '0';
      window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    }, 200);

    setTimeout(() => {
      if(document.body.contains(flash)) document.body.removeChild(flash);
    }, 500);
  };

  return (
    <section className="relative min-h-[100vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-[#08080f]">
      
      {/* Canvas Star Field */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Background Cinematic Glows */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 3, ease: "easeOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-mars-primary/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen"
      />

      {/* Main Content Layer */}
      <motion.div style={{ y: contentY }} className="z-10 max-w-6xl w-full flex flex-col items-center">
        
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="inline-block px-5 py-2 rounded-full border border-mars-primary/20 bg-mars-primary/5 text-mars-highlight text-[10px] font-black uppercase tracking-[0.5em] mb-12"
        >
          MISSION: VANGUARD-01 // EARTH DEPARTURE
        </motion.div>

        {/* Center: Large Stacked Heading */}
        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-7xl md:text-[12rem] font-black leading-[0.8] tracking-[4px] select-none text-white uppercase drop-shadow-2xl"
          style={{ fontWeight: 900 }}
        >
          ZERO G<br />
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 2 }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-[#c1440e] to-[#ff6b35] drop-shadow-[0_0_50px_rgba(193,68,14,0.4)] block mt-4"
          >
            MARS
          </motion.span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="text-xl md:text-2xl mt-12 mb-16 italic text-mars-highlight/80 font-medium tracking-wide"
        >
          228 million kilometers. 259 days. One destination.
        </motion.p>

        {/* Left: Animated Earth SVG */}
        <motion.div 
          className="absolute left-10 md:left-24 top-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center opacity-80"
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        >
          <svg width="100" height="100" viewBox="0 0 100 100" className="drop-shadow-[0_0_20px_rgba(74,222,128,0.2)]">
            <circle cx="50" cy="50" r="40" fill="#1e3a5f" />
            <path d="M50 10 A40 40 0 0 1 90 50 A40 10 0 0 1 50 90 A40 40 0 0 1 10 50 A40 10 0 0 1 50 10" fill="none" stroke="#2a4a7f" strokeWidth="1"/>
            <path d="M20 50 Q 40 20 60 40 T 80 50" fill="none" stroke="#66c0f4" strokeWidth="8" strokeLinecap="round" opacity="0.6"/>
            <path d="M30 70 Q 50 50 70 80" fill="none" stroke="#87d3f8" strokeWidth="6" strokeLinecap="round" opacity="0.5"/>
            <path d="M70 30 Q 80 40 85 30" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.4"/>
          </svg>
        </motion.div>

        {/* Right: Small Mars SVG with Trajectory */}
        <div className="absolute right-10 md:right-24 top-1/2 -translate-y-1/2 hidden lg:block opacity-80">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 2 }}
            className="relative flex items-center justify-center"
          >
            {/* Dashed trajectory line connecting from left to right */}
            <svg className="absolute -left-[600px] top-1/2 -translate-y-1/2 w-[550px] h-[100px] pointer-events-none" viewBox="0 0 550 100">
              <motion.path 
                d="M 0 50 Q 275 -50 550 50" 
                fill="none" 
                stroke="#c1440e" 
                strokeWidth="2" 
                strokeDasharray="8 8" 
                opacity="0.3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1.5, duration: 3, ease: "easeInOut" }}
              />
            </svg>
            
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 200, repeat: Infinity, ease: 'linear' }}
            >
              <svg width="40" height="40" viewBox="0 0 40 40" className="drop-shadow-[0_0_15px_rgba(193,68,14,0.6)] z-10 relative">
                <circle cx="20" cy="20" r="15" fill="#c1440e" />
                <circle cx="16" cy="14" r="3" fill="#8a2e06" opacity="0.5" />
                <circle cx="24" cy="22" r="4" fill="#8a2e06" opacity="0.4" />
                <circle cx="14" cy="26" r="2" fill="#8a2e06" opacity="0.6" />
              </svg>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-8"
        >
          <motion.button
            onClick={handleIgnite}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 35px #c1440e",
            }}
            whileTap={{ scale: 0.95 }}
            className="px-14 py-5 bg-[#c1440e] text-white font-black uppercase tracking-[0.4em] rounded-full transition-all text-[12px] shadow-[0_0_20px_#c1440e] group relative border border-[#ff6b35]/30 overflow-hidden"
          >
            <span className="relative z-10">Ignite Engines</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#c1440e] to-[#ff6b35] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
