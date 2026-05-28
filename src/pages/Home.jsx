import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Heart, Award, Shield, Users, ArrowLeft } from 'lucide-react';
import AnimatedStats from '../components/AnimatedStats';
import PageWrapper from '../components/PageWrapper';

const Home = ({ setCurrentPage }) => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "Before joining the vocational training program at She Can, I struggled to support my family. Today, I run my own tailoring shop and employ three other women in my village.",
      name: "Priyah Sharma",
      role: "Micro-business Owner",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      quote: "The digital literacy initiative gave me the skills and confidence to apply for a software engineering scholarship. I am now working at a global tech firm.",
      name: "Anjali Mehta",
      role: "Junior Software Engineer",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      quote: "The healthcare awareness camp organized by She Can diagnosed my condition early and literally saved my life. The doctors and volunteers were absolute angels.",
      name: "Fatima Khan",
      role: "Community Health Advocate",
      image: "https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&q=80&w=150&h=150"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const previewPrograms = [
    {
      icon: <Award className="w-8 h-8 text-brand-rose" />,
      title: "Educate & Elevate",
      desc: "Providing academic scholarships, basic literacy, and career coaching to girls from marginalized settings."
    },
    {
      icon: <Shield className="w-8 h-8 text-brand-primary" />,
      title: "Livelihood Training",
      desc: "Hands-on vocational courses in tech, tailoring, financial literacy, and entrepreneurship management."
    },
    {
      icon: <Users className="w-8 h-8 text-brand-coral" />,
      title: "Health & Well-being",
      desc: "Delivering crucial primary reproductive healthcare, nutritional aid, and mental health counseling services."
    }
  ];

  return (
    <PageWrapper>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center px-4 sm:px-6 lg:px-8 overflow-hidden py-12 md:py-20">
        <div className="absolute right-0 top-[10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-brand-rose/5 dark:bg-brand-rose/10 blur-[80px] md:blur-[120px] pointer-events-none" />
        <div className="absolute left-[10%] bottom-[5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-brand-primary/5 dark:bg-brand-primary/10 blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col space-y-8 text-left">
            <motion.div 
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-card border border-brand-rose/15 w-fit"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Heart className="w-4 h-4 text-brand-rose fill-brand-rose" />
              <span className="text-xs font-bold tracking-widest text-brand-rose dark:text-brand-rose-light uppercase">
                Bridging the Equality Gap
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.08] font-sans"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Empowering <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-rose to-brand-coral">Women.</span><br />
              Changing the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-rose to-brand-coral">World.</span>
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-slate-600 dark:text-slate-350 max-w-xl leading-relaxed font-normal"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              She Can Foundation works at the grassroots to nurture educational equality, professional training, healthcare accessibility, and financial independence for women worldwide.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <button
                onClick={() => setCurrentPage('join')}
                className="flex items-center justify-center space-x-2 px-8 py-4 rounded-full btn-gradient shadow-lg text-base font-bold"
              >
                <span>Join As Volunteer</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => setCurrentPage('donate')}
                className="flex items-center justify-center space-x-2 px-8 py-4 rounded-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700 font-bold text-base shadow-sm"
              >
                <Heart className="w-5 h-5 text-brand-rose fill-brand-rose/20" />
                <span>Support Our Cause</span>
              </button>
            </motion.div>
          </div>

          {/* Hero Right Visuals (Parallax Floating Graphics) */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-8">
            <motion.div
              className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-3xl overflow-hidden border border-white/20 shadow-2xl z-10 bg-slate-800"
              initial={{ opacity: 0, scale: 0.8, rotate: 3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 80, damping: 15, delay: 0.2 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=600" 
                alt="Women leaders collaborating" 
                className="w-full h-full object-cover brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-card border border-white/20 flex items-center space-x-3 text-left">
                <div className="p-2 bg-brand-rose rounded-xl text-white">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white text-sm font-black uppercase tracking-wider">100% NGO Credibility</h4>
                  <p className="text-slate-350 text-[10px] -mt-0.5">ISO 9001 Certified & Transparent Audit Reports</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Card 1: Female Developer/Education */}
            <motion.div
              className="absolute -top-4 -left-4 w-40 p-4 rounded-2xl glass-card hidden sm:flex flex-col space-y-1.5 shadow-xl border border-white/25 z-20"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="w-8 h-8 rounded-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" 
                  alt="Student"
                  className="w-full h-full object-cover" 
                />
              </div>
              <span className="text-[10px] font-extrabold text-brand-primary dark:text-brand-primary-light uppercase tracking-wider">Tech Graduate</span>
              <p className="text-slate-700 dark:text-slate-200 text-xs font-bold leading-tight">Anjali got hired as a developer!</p>
            </motion.div>

            {/* Floating Card 2: Interactive Impact Indicator */}
            <motion.div
              className="absolute -bottom-6 -right-6 p-4 rounded-2xl glass-card hidden sm:flex items-center space-x-3 border border-white/25 z-20 shadow-xl"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Active Volunteers</span>
                <span className="text-base font-black text-slate-800 dark:text-white">1,500+ Worldwide</span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <AnimatedStats />

      {/* 3. ABOUT PREVIEW SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-slate-50 dark:bg-brand-darkBg/30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-5 relative">
            <div className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700">
              <img 
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600" 
                alt="Women study community" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
            </div>

            {/* Glowing decoration card */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-[85%] p-5 rounded-3xl glass-card border border-white/20 shadow-xl flex items-center space-x-4">
              <div className="p-3 bg-brand-rose/10 rounded-2xl">
                <Heart className="w-6 h-6 text-brand-rose" />
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-slate-850 dark:text-white">Empowering Households</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">One woman's financial literacy uplifts an entire generation.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            <span className="text-xs font-extrabold tracking-widest text-brand-primary dark:text-brand-primary-light uppercase">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
              Inspiring Self-Reliance at the Heart of Every Community
            </h2>
            <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-base">
              She Can Foundation emerged in 2018 with a simple, powerful vision: that an empowered, educated woman is the cornerstone of a thriving, inclusive society. What began as a local mobile medical van and a one-room typing club has expanded into a global network.
            </p>
            <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-base">
              We focus on building long-term micro-entrepreneurship loops and providing digital education to women of all backgrounds, giving them physical and financial agency.
            </p>
            <div className="pt-4">
              <button
                onClick={() => setCurrentPage('about')}
                className="flex items-center space-x-2 font-bold text-brand-primary dark:text-brand-primary-light hover:text-brand-rose transition-colors duration-200"
              >
                <span>Read Our Full Story Journey</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 4. PROGRAMS TEASER SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold tracking-widest text-brand-rose dark:text-brand-rose-light uppercase">
              Our Initiatives
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-3 mb-5">
              Providing Pathways to Independence
            </h2>
            <p className="text-slate-600 dark:text-slate-350">
              We design structured programs focused on three core pillars: education, practical vocations, and physical healthcare.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {previewPrograms.map((prog, idx) => (
              <motion.div
                key={idx}
                className="p-8 rounded-3xl glass-card border border-slate-100 dark:border-brand-darkBg-border/40 text-left hover:scale-[1.02] hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div>
                  <div className="p-4 bg-slate-100 dark:bg-slate-800/60 rounded-2xl w-fit mb-6">
                    {prog.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {prog.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed mb-6">
                    {prog.desc}
                  </p>
                </div>
                <button
                  onClick={() => setCurrentPage('programs')}
                  className="flex items-center space-x-2 font-bold text-sm text-brand-primary dark:text-brand-primary-light hover:text-brand-rose group w-fit"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS SLIDER */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-indigo-900/5 dark:bg-indigo-950/10 relative overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] w-[500px] h-[500px] rounded-full bg-brand-primary/5 blur-[80px] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-xs font-extrabold tracking-widest text-brand-rose dark:text-brand-rose-light uppercase">
            Stories of Hope
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-3 mb-12">
            Voices of Impact
          </h2>

          <div className="min-h-[280px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center"
              >
                <p className="text-lg md:text-xl italic text-slate-700 dark:text-slate-200 font-medium max-w-2xl leading-relaxed mb-8">
                  "{testimonials[activeTestimonial].quote}"
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-brand-rose">
                    <img 
                      src={testimonials[activeTestimonial].image} 
                      alt={testimonials[activeTestimonial].name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {testimonials[activeTestimonial].name}
                    </h4>
                    <p className="text-xs text-brand-primary dark:text-brand-primary-light font-bold">
                      {testimonials[activeTestimonial].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Testimonial Nav Dots */}
          <div className="flex items-center justify-center space-x-3 mt-10">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  activeTestimonial === idx 
                    ? 'w-8 bg-brand-rose' 
                    : 'bg-slate-300 dark:bg-slate-700'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL-TO-ACTION BANNER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden relative shadow-2xl bg-slate-900 text-white p-8 md:p-16">
          {/* Glowing gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-rose to-brand-coral opacity-90 mix-blend-multiply" />
          <div className="absolute left-[-20%] bottom-[-25%] w-[400px] h-[400px] rounded-full bg-yellow-400/25 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white font-sans">
              Be the Catalyst for Lasting Change
            </h2>
            <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
              Every small volunteer support or monthly contribution provides a girl with a technical coding syllabus, vital prenatal medicines, or vocational tools to launch a business.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4 w-full max-w-sm">
              <button
                onClick={() => setCurrentPage('join')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-slate-950 font-bold hover:shadow-lg transition-transform active:scale-95 duration-200"
              >
                Become a Volunteer
              </button>
              <button
                onClick={() => setCurrentPage('donate')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-slate-900/40 hover:bg-slate-900/60 border border-white/20 text-white font-bold transition-all"
              >
                Donate Support
              </button>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Home;
