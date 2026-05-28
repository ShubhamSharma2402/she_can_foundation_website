import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

export const Counter = ({ target, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing curve (easeOutQuad)
      const easeProgress = progress * (2 - progress);
      
      setCount(Math.floor(easeProgress * target));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    window.requestAnimationFrame(step);
  }, [hasStarted, target, duration]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const AnimatedStats = () => {
  const stats = [
    { target: 15000, suffix: '+', label: 'Women Empowered' },
    { target: 250, suffix: '+', label: 'Villages Transformed' },
    { target: 85, suffix: '%', label: 'Employment Rate' },
    { target: 50, suffix: '+', label: 'Corporate Partners' },
  ];

  return (
    <section className="relative py-20 px-4 md:px-8 bg-slate-900 text-white overflow-hidden">
      {/* Background glowing blob */}
      <div className="absolute right-[-10%] top-[-20%] w-[500px] h-[500px] rounded-full bg-brand-rose/10 blur-[100px] pointer-events-none" />
      <div className="absolute left-[-10%] bottom-[-20%] w-[500px] h-[500px] rounded-full bg-brand-primary/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center justify-center text-center p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-primary-light via-brand-rose to-brand-coral mb-2">
                <Counter target={stat.target} suffix={stat.suffix} />
              </h3>
              <p className="text-sm md:text-base font-medium tracking-wide text-slate-400">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AnimatedStats;
