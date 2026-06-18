import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Elegant, variable loading speed to mimic actual asset hydration
    let currentProgress = 0;
    const interval = setInterval(() => {
      // Stagger steps to look highly custom and realistic
      const increment = Math.floor(Math.random() * 8) + 2; 
      currentProgress = Math.min(currentProgress + increment, 100);
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsDone(true);
          setTimeout(() => {
            onComplete();
          }, 800); // Wait for AnimatePresence slide out transition
        }, 600); // Give user a brief moment to register the 100% full visual completion state
      }
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Format progression integers as padded elegant strings (e.g., "009", "042", "100")
  const paddedProgress = progress.toString().padStart(3, '0');

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          id="preloader-overlay"
          initial={{ opacity: 1 }}
          exit={{ 
            y: '-100%',
            opacity: 0,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 bg-[#0C0C0C] z-[9999] flex flex-col justify-between p-8 sm:p-16 select-none pointer-events-auto"
        >
          {/* Top Row: System Status / Branding */}
          <div className="w-full flex justify-between items-start">
            <div className="flex flex-col">
              <span className="font-mono text-[10px] tracking-[0.4em] text-[#D7E2EA]/40 uppercase font-bold">
                PORTFOLIO PLATFORM
              </span>
              <span className="text-xs text-[#D7E2EA]/80 font-medium tracking-wide mt-1 uppercase">
                HARI &copy; 2026
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-[9px] tracking-widest text-[#D7E2EA]/50 uppercase">
                SYS_ONLINE
              </span>
            </div>
          </div>

          {/* Middle Row: Massive, elegant progress number */}
          <div className="flex flex-col items-center justify-center text-center">
            <div className="relative overflow-hidden h-[12vw] sm:h-[10vw] flex items-center justify-center">
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="font-sans font-extrabold text-[12vw] sm:text-[10vw] tracking-tighter leading-none hero-heading"
              >
                {paddedProgress}
              </motion.div>
            </div>
            
            <p className="font-mono text-[9px] sm:text-[10px] tracking-[0.6em] text-[#D7E2EA]/40 uppercase mt-4 max-w-xs leading-relaxed">
              CREATING IMMERSIVE REALITIES
            </p>
          </div>

          {/* Bottom Row: Thin, sophisticated micro progress line */}
          <div className="w-full flex flex-col gap-4">
            {/* The actual line gauge */}
            <div className="w-full h-[1px] bg-[#D7E2EA]/5 relative overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#646973] to-[#BBCCD7]"
                style={{ width: `${progress}%` }}
                layout
              />
            </div>

            <div className="w-full flex justify-between items-center font-mono text-[9px] text-[#D7E2EA]/30 tracking-widest uppercase">
              <div>
                HYDRATING CORE VECTOR GRAPHICS...
              </div>
              <div>
                [ {paddedProgress}/100 ]
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
