import React from 'react';
import { motion } from 'framer-motion';

const FloatingBlobs = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Pink Blob */}
      <motion.div
        className="absolute w-[300px] h-[300px] md:w-[600px] md:h-[600px] rounded-full bg-gradient-to-r from-brand-rose/20 to-pink-500/20 blur-[60px] md:blur-[100px] mesh-blob"
        style={{ top: '10%', left: '-10%' }}
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -70, 40, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Indigo Blob */}
      <motion.div
        className="absolute w-[350px] h-[350px] md:w-[700px] md:h-[700px] rounded-full bg-gradient-to-r from-brand-primary/20 to-indigo-500/20 blur-[70px] md:blur-[110px] mesh-blob"
        style={{ bottom: '20%', right: '-15%' }}
        animate={{
          x: [0, -60, 40, 0],
          y: [0, 50, -40, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Warm Coral/Orange Blob */}
      <motion.div
        className="absolute w-[250px] h-[250px] md:w-[500px] md:h-[500px] rounded-full bg-gradient-to-r from-brand-coral/10 to-orange-400/20 blur-[50px] md:blur-[90px] mesh-blob"
        style={{ top: '45%', left: '40%' }}
        animate={{
          x: [0, 30, -50, 0],
          y: [0, 60, -30, 0],
          scale: [1, 1.2, 0.85, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
};

export default FloatingBlobs;
