import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X } from 'lucide-react';

const SuccessModal = ({ isOpen, onClose, userName }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur overlay */}
          <motion.div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            className="relative w-full max-w-md p-8 rounded-3xl glass-card text-center z-10 overflow-hidden"
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {/* Ambient gradients */}
            <div className="absolute right-0 top-0 w-24 h-24 rounded-full bg-emerald-500/10 blur-xl pointer-events-none" />
            <div className="absolute left-0 bottom-0 w-24 h-24 rounded-full bg-brand-primary/10 blur-xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Checked Animation */}
            <motion.div
              className="flex justify-center mb-6"
              initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', delay: 0.15, stiffness: 200 }}
            >
              <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 rounded-full">
                <CheckCircle className="w-16 h-16 text-emerald-500 fill-emerald-500/15" />
              </div>
            </motion.div>

            {/* Content text */}
            <h3 className="text-2xl font-black text-slate-800 dark:text-white mb-2 leading-tight">
              Welcome to the Movement!
            </h3>
            
            <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed mb-6">
              Thank you, <strong className="text-brand-rose dark:text-brand-rose-light font-bold">{userName || 'Changemaker'}</strong>! Your request to join the <strong className="font-semibold text-brand-primary dark:text-brand-primary-light">She Can Foundation</strong> has been successfully received. We will contact you via email and mobile within 24-48 hours.
            </p>

            {/* Interactive Confirm Button */}
            <button
              onClick={onClose}
              className="w-full py-3.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold tracking-wide hover:shadow-lg transition-transform active:scale-95 duration-200"
            >
              Let's Empower Together
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SuccessModal;
