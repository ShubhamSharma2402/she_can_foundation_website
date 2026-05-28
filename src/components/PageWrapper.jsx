import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const PageWrapper = ({ children }) => {
  // Ensure that scroll resets to top of the page on route mount
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant' // Fast reset
    });
  }, []);

  const pageVariants = {
    initial: {
      opacity: 0,
      y: 20,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.6, -0.05, 0.01, 0.9],
        staggerChildren: 0.1
      }
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.4,
        ease: 'easeInOut'
      }
    }
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="relative w-full pt-24 pb-12 z-10 min-h-[calc(100vh-64px)] flex flex-col justify-between"
    >
      {children}
    </motion.div>
  );
};

export default PageWrapper;
