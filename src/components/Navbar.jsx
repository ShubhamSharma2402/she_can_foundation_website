import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { Menu, X, Sun, Moon, Heart } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  
  // Hook for top page scroll progress indicator
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Programs', id: 'programs' },
    { name: 'Join Us', id: 'join' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (id) => {
    setCurrentPage(id);
    setIsOpen(false);
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'glass-nav py-3' 
            : 'bg-transparent py-5 border-b border-transparent shadow-none'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* Scroll Progress Bar */}
        <motion.div 
          className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-primary via-brand-rose to-brand-coral origin-left"
          style={{ scaleX: scrollYProgress }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo Silhouette + Name */}
            <div 
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => handleLinkClick('home')}
            >
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-brand-rose/30 shadow-md group-hover:scale-105 transition-transform duration-300">
                <img 
                  src="/logo.jpg" 
                  alt="She Can Foundation Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-brand-rose to-brand-coral dark:from-indigo-400 dark:via-pink-400 dark:to-orange-400">
                  SHE CAN
                </span>
                <span className="text-[9px] font-bold tracking-[0.25em] text-slate-500 dark:text-slate-400 -mt-1 uppercase">
                  FOUNDATION
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-6">
              {navLinks.map((link) => (
                <div key={link.id} className="relative">
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className={`text-sm font-semibold tracking-wide transition-colors duration-200 py-1.5 px-3 rounded-full hover:text-brand-rose ${
                      currentPage === link.id
                        ? 'text-brand-primary dark:text-brand-primary-light font-bold bg-slate-100/50 dark:bg-slate-800/40'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {link.name}
                  </button>
                  {currentPage === link.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-[-6px] left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-brand-rose"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* CTA + Utilities */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Donate Button */}
              <button
                onClick={() => setCurrentPage('donate')}
                className="flex items-center space-x-2 px-5 py-2.5 rounded-full btn-gradient-coral font-bold text-sm shadow-md"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Donate Now</span>
              </button>
            </div>

            {/* Mobile utilities / burger */}
            <div className="flex items-center space-x-2 md:hidden">
              {/* Theme Toggle (Mobile) */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-30 md:hidden bg-white dark:bg-brand-darkBg flex flex-col justify-center px-8"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
          >
            {/* Background Blob in mobile menu */}
            <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-brand-rose/10 blur-[80px]" />

            <div className="flex flex-col space-y-6 text-left relative z-10">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-3xl font-bold tracking-wide text-left ${
                    currentPage === link.id
                      ? 'text-brand-rose'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {link.name}
                </motion.button>
              ))}

              <motion.div
                className="h-[1px] bg-slate-100 dark:bg-brand-darkBg-border/50 my-4"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.4 }}
              />

              <motion.button
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                onClick={() => handleLinkClick('donate')}
                className="flex items-center justify-center space-x-2 py-4 rounded-full btn-gradient-coral font-bold text-lg shadow-lg text-center"
              >
                <Heart className="w-5 h-5 fill-white" />
                <span>Donate Now</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
