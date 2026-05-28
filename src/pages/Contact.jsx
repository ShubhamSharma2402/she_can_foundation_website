import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, ChevronUp, AlertCircle, RefreshCw } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      q: "Where do my donations go?",
      a: "She Can is built on absolute fiscal integrity. 91% of every dollar goes directly into procuring tech student laptops, reproductive sanitary kits, and mobile health van hardware. Only 9% is allocated to local staffing and administrative checks."
    },
    {
      q: "Can I volunteer virtually from another country?",
      a: "Absolutely! We conduct our coding bootcamps, resume review panels, and bookkeeping workshops virtually. You can coordinate with students over Zoom/Teams from anywhere in the world."
    },
    {
      q: "How are women selected for the programs?",
      a: "Our field managers coordinate directly with village leaders, local public schools, and community health centers to identify girls and women who lack basic academic access or are living under harsh economic conditions."
    },
    {
      q: "Are the training programs free?",
      a: "Yes. Every course, textbook, software license, sanitary pack, and medical diagnostic test is 100% free of charge to our beneficiaries, funded entirely by global sponsors and donors."
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const toggleFaq = (index) => {
    setActiveFaq(prev => (prev === index ? null : index));
  };

  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10 text-left">
        
        {/* 1. HERO HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold tracking-widest text-brand-rose dark:text-brand-rose-light uppercase">
            Get in Touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
            We'd Love to Hear From You
          </h1>
          <p className="text-slate-600 dark:text-slate-350 text-sm sm:text-base leading-relaxed">
            Have questions about volunteer openings, corporate partnerships, or donation audits? Send us a message!
          </p>
        </div>

        {/* 2. CONTACT COLUMNS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
              Contact Information
            </h2>
            
            <div className="p-6 rounded-2xl glass-card border border-slate-100 dark:border-brand-darkBg-border/40 flex items-start space-x-4">
              <div className="p-3 bg-brand-primary/10 rounded-xl text-brand-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">Our Headquarters</h3>
                <p className="text-xs text-slate-550 dark:text-slate-400 leading-relaxed">
                  124 Empowerment Blvd, Sector 8, Innovation Hub, New Delhi, 110001
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-slate-100 dark:border-brand-darkBg-border/40 flex items-start space-x-4">
              <div className="p-3 bg-brand-rose/10 rounded-xl text-brand-rose">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">Call Representative</h3>
                <p className="text-xs text-slate-550 dark:text-slate-400">
                  +91 98765 43210 (Mon - Sat, 9:00 AM - 6:00 PM IST)
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-slate-100 dark:border-brand-darkBg-border/40 flex items-start space-x-4">
              <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-500">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">Direct Support</h3>
                <p className="text-xs text-slate-550 dark:text-slate-400">
                  contact@shecanfoundation.org
                </p>
              </div>
            </div>

            {/* MOCK MAP BLOCK */}
            <div className="h-48 rounded-3xl overflow-hidden relative border border-slate-200 dark:border-brand-darkBg-border/40 shadow-sm bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <div className="absolute inset-0 bg-slate-900/5 dark:bg-slate-900/40 z-10" />
              <div className="relative z-20 text-center p-6 flex flex-col items-center">
                <AlertCircle className="w-6 h-6 text-brand-rose mb-2 animate-bounce" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-white">Empowerment Hub</span>
                <span className="text-[9px] text-slate-500 mt-0.5">Interactive Google Maps UI Mock</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl glass-card border border-slate-100 dark:border-brand-darkBg-border/40 shadow-xl relative overflow-hidden">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">
                Send a Message
              </h2>
              <p className="text-xs text-slate-400 mb-8">
                Typical response latency is under 24 hours. Fill the feedback fields.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-brand-darkBg-border/60 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-brand-rose focus:outline-none transition-all placeholder:text-slate-400 text-sm text-slate-800 dark:text-slate-200"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-brand-darkBg-border/60 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-brand-rose focus:outline-none transition-all placeholder:text-slate-400 text-sm text-slate-800 dark:text-slate-200"
                      placeholder="Your email address"
                    />
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-brand-darkBg-border/60 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-brand-rose focus:outline-none transition-all placeholder:text-slate-400 text-sm text-slate-800 dark:text-slate-200"
                    placeholder="Subject of inquiry (optional)"
                  />
                </div>

                <div>
                  <textarea
                    name="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-brand-darkBg-border/60 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-brand-rose focus:outline-none transition-all placeholder:text-slate-400 text-sm text-slate-800 dark:text-slate-200"
                    placeholder="How can we help you? Write message..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || submitted}
                  className="w-full py-4 rounded-2xl btn-gradient font-bold text-sm tracking-wide flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Sending your message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Direct Message</span>
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      className="p-4 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-250 dark:border-emerald-500/30 rounded-2xl flex items-center space-x-3 text-emerald-600 dark:text-emerald-450 mt-4 text-xs font-semibold"
                    >
                      <CheckCircleIcon />
                      <span>Thank you! Your message has been sent successfully. We will email you shortly.</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>

        </div>

        {/* 3. FAQ ACCORDION SECTION */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs font-extrabold tracking-widest text-brand-primary dark:text-brand-primary-light uppercase">
              Common Inquiries
            </span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-100 dark:border-brand-darkBg-border/40 overflow-hidden glass-card transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-6 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center space-x-3 text-left">
                    <HelpCircle className="w-5 h-5 text-brand-rose shrink-0" />
                    <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                      {faq.q}
                    </span>
                  </div>
                  {activeFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </button>

                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden bg-slate-50/50 dark:bg-brand-darkBg-card/30"
                    >
                      <p className="px-6 pb-6 pt-2 text-xs sm:text-sm text-slate-650 dark:text-slate-350 leading-relaxed border-t border-slate-100 dark:border-brand-darkBg-border/20">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

      </div>
    </PageWrapper>
  );
};

const CheckCircleIcon = () => (
  <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

export default Contact;
