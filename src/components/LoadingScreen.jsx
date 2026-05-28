import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Simulate loading completion
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900 overflow-hidden"
          exit={{
            y: '-100%',
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
          }}
        >
          {/* Pulsing blurred background elements */}
          <div className="absolute w-[400px] h-[400px] rounded-full bg-brand-primary/10 blur-[80px]" />
          <div className="absolute w-[400px] h-[400px] rounded-full bg-brand-rose/10 blur-[80px] translate-x-20 translate-y-20" />

          {/* Logo container with pulse rings */}
          <div className="relative flex items-center justify-center mb-6">
            <motion.div
              className="absolute w-24 h-24 rounded-full border-2 border-brand-rose/30"
              animate={{ scale: [1, 1.8, 1], opacity: [0.8, 0, 0.8] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute w-24 h-24 rounded-full border-2 border-brand-primary/30"
              animate={{ scale: [1.2, 2.2, 1.2], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />
            <motion.div
              className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-brand-rose bg-slate-800 shadow-2xl flex items-center justify-center"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            >
              <img 
                src="/logo.jpg" 
                alt="She Can Foundation Logo" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </motion.div>
          </div>

          {/* Typography elements */}
          <div className="overflow-hidden h-10 flex items-center justify-center">
            <motion.h1
              className="text-white text-3xl font-extrabold tracking-wider"
              initial={{ y: 40 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
            >
              SHE CAN
            </motion.h1>
          </div>

          <div className="overflow-hidden h-6 flex items-center justify-center mb-8">
            <motion.p
              className="text-brand-rose-light text-sm font-semibold tracking-[0.3em] uppercase"
              initial={{ y: 25 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
            >
              FOUNDATION
            </motion.p>
          </div>

          {/* Loading bar tracker */}
          <div className="relative w-48 h-1 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-brand-primary via-brand-rose to-brand-coral"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
