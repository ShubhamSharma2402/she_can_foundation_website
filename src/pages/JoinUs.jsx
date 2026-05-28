import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Trophy, Earth, ShieldCheck, RefreshCw } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import SuccessModal from '../components/SuccessModal';

const JoinUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    location: '',
    interest: 'Education & Coding'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  const validateField = (name, value) => {
    let error = '';
    if (name === 'name') {
      if (value.trim().length < 2) {
        error = 'Name must be at least 2 characters.';
      }
    } else if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        error = 'Please enter a valid email address.';
      }
    } else if (name === 'mobile') {
      const phoneRegex = /^[+]?[0-9\s-]{10,14}$/;
      if (!phoneRegex.test(value.trim())) {
        error = 'Please enter a valid mobile number (min 10 digits).';
      }
    } else if (name === 'location') {
      if (value.trim().length < 2) {
        error = 'Location is required.';
      }
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Live validation
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) {
        newErrors[key] = error;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Submit mock simulation
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedName(formData.name);
      setShowSuccess(true);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        mobile: '',
        location: '',
        interest: 'Education & Coding'
      });
      setErrors({});
    }, 1800);
  };

  const perks = [
    {
      icon: <Sparkles className="w-5 h-5 text-brand-rose" />,
      title: "Direct Grassroots Impact",
      desc: "Work side-by-side with women, helping them debug react pages, learn patterns, or run community campaigns."
    },
    {
      icon: <Trophy className="w-5 h-5 text-brand-primary" />,
      title: "Global NGO Certificate",
      desc: "Earn ISO-certified global volunteering credit hours, recommendations, and linkedin endorsement badges."
    },
    {
      icon: <Earth className="w-5 h-5 text-brand-coral" />,
      title: "Collaborative Leadership Network",
      desc: "Connect with tech mentors, NGO planners, and founders during our monthly online summits and forums."
    }
  ];

  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        
        {/* Success Feedback Modal */}
        <SuccessModal 
          isOpen={showSuccess} 
          onClose={() => setShowSuccess(false)} 
          userName={submittedName} 
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Join Us Left Column: Inspiration & Benefits */}
          <div className="lg:col-span-5 text-left flex flex-col space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-extrabold tracking-widest text-brand-rose dark:text-brand-rose-light uppercase">
                Support Community
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
                Become the Bridge to a Girl's Future
              </h1>
              <p className="text-slate-650 dark:text-slate-350 text-sm leading-relaxed font-normal">
                Volunteering with the She Can Foundation is not about donating hours; it's about sharing expertise, transferring confidence, and reshaping societal benchmarks.
              </p>
            </div>

            {/* Perks Listing */}
            <div className="flex flex-col space-y-6">
              {perks.map((perk, idx) => (
                <div key={idx} className="flex space-x-4">
                  <div className="p-3 bg-slate-100 dark:bg-slate-800/80 rounded-2xl shrink-0 h-fit">
                    {perk.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                      {perk.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                      {perk.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Micro Quote Badges */}
            <div className="p-5 rounded-2xl bg-indigo-900/5 dark:bg-indigo-950/20 border border-slate-200/40 dark:border-brand-darkBg-border/30 flex items-center space-x-3.5">
              <ShieldCheck className="w-8 h-8 text-brand-primary shrink-0" />
              <p className="text-[11px] text-slate-550 dark:text-slate-350 leading-relaxed">
                She Can respects your data. By volunteering, your contact credentials are encrypted and only accessible to accredited camp managers.
              </p>
            </div>
          </div>

          {/* Join Us Right Column: Animated Form Card */}
          <div className="lg:col-span-7">
            <motion.div
              className="p-6 sm:p-10 rounded-3xl glass-card border border-slate-100 dark:border-brand-darkBg-border/40 shadow-xl"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <h2 className="text-2xl font-black text-slate-900 dark:text-white text-left mb-2 leading-tight">
                Submit Your Volunteer Profile
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs text-left mb-8">
                Fields marked with a live validator. Provide accurate data.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                
                {/* Name Input */}
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full bg-slate-50 dark:bg-slate-800/40 rounded-2xl px-5 py-4 border ${
                      errors.name 
                        ? 'border-red-400 focus:ring-red-400' 
                        : formData.name && !errors.name 
                          ? 'border-emerald-450 dark:border-emerald-500/40 focus:ring-emerald-400'
                          : 'border-slate-200 dark:border-brand-darkBg-border/60 focus:ring-brand-rose'
                    } focus:outline-none focus:ring-2 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-850 dark:text-slate-200 text-sm`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <span className="block mt-1.5 ml-2 text-xs font-semibold text-red-500">
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Email Input */}
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-slate-50 dark:bg-slate-800/40 rounded-2xl px-5 py-4 border ${
                      errors.email 
                        ? 'border-red-400 focus:ring-red-400' 
                        : formData.email && !errors.email 
                          ? 'border-emerald-450 dark:border-emerald-500/40 focus:ring-emerald-400'
                          : 'border-slate-200 dark:border-brand-darkBg-border/60 focus:ring-brand-rose'
                    } focus:outline-none focus:ring-2 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-850 dark:text-slate-200 text-sm`}
                    placeholder="Enter your email address"
                  />
                  {errors.email && (
                    <span className="block mt-1.5 ml-2 text-xs font-semibold text-red-500">
                      {errors.email}
                    </span>
                  )}
                </div>

                {/* Mobile Number Input */}
                <div className="relative">
                  <input
                    type="text"
                    name="mobile"
                    required
                    value={formData.mobile}
                    onChange={handleChange}
                    className={`w-full bg-slate-50 dark:bg-slate-800/40 rounded-2xl px-5 py-4 border ${
                      errors.mobile 
                        ? 'border-red-400 focus:ring-red-400' 
                        : formData.mobile && !errors.mobile 
                          ? 'border-emerald-450 dark:border-emerald-500/40 focus:ring-emerald-400'
                          : 'border-slate-200 dark:border-brand-darkBg-border/60 focus:ring-brand-rose'
                    } focus:outline-none focus:ring-2 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-850 dark:text-slate-200 text-sm`}
                    placeholder="Enter mobile number (e.g. +91 9876543210)"
                  />
                  {errors.mobile && (
                    <span className="block mt-1.5 ml-2 text-xs font-semibold text-red-500">
                      {errors.mobile}
                    </span>
                  )}
                </div>

                {/* Location Input */}
                <div className="relative">
                  <input
                    type="text"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleChange}
                    className={`w-full bg-slate-50 dark:bg-slate-800/40 rounded-2xl px-5 py-4 border ${
                      errors.location 
                        ? 'border-red-400 focus:ring-red-400' 
                        : formData.location && !errors.location 
                          ? 'border-emerald-450 dark:border-emerald-500/40 focus:ring-emerald-400'
                          : 'border-slate-200 dark:border-brand-darkBg-border/60 focus:ring-brand-rose'
                    } focus:outline-none focus:ring-2 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-850 dark:text-slate-200 text-sm`}
                    placeholder="Enter city and country"
                  />
                  {errors.location && (
                    <span className="block mt-1.5 ml-2 text-xs font-semibold text-red-500">
                      {errors.location}
                    </span>
                  )}
                </div>

                {/* Preferred Interest Dropdown */}
                <div className="relative flex flex-col space-y-2">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-2">
                    Primary Area of Volunteering
                  </label>
                  <select
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    className="w-full bg-slate-50 dark:bg-slate-800/40 rounded-2xl px-5 py-4 border border-slate-200 dark:border-brand-darkBg-border/60 focus:ring-brand-rose focus:outline-none focus:ring-2 text-slate-850 dark:text-slate-200 text-sm appearance-none cursor-pointer"
                  >
                    <option value="Education & Coding">Technical Mentorship (HTML/CSS/React)</option>
                    <option value="Vocational Tailoring">Vocational Training (Sewing/Boutiques)</option>
                    <option value="Maternal Healthcare">Healthcare Camps (Nursing/Hygiene)</option>
                    <option value="Advocacy Clinics">Advocacy & Legal Aid Counsel</option>
                    <option value="Fundraising Loops">NGO Fundraising & Outreach</option>
                  </select>
                </div>

                {/* Submission CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl btn-gradient font-bold text-sm tracking-wider flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Verifying Application credentials...</span>
                    </>
                  ) : (
                    <>
                      <Heart className="w-5 h-5 fill-white/10" />
                      <span>Submit Request Join Us</span>
                    </>
                  )}
                </button>

              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </PageWrapper>
  );
};

export default JoinUs;
