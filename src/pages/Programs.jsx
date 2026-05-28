import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Scissors, Stethoscope, Landmark, LandmarkIcon, ChevronDown, CheckCircle, ChevronUp } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const Programs = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedCard, setExpandedCard] = useState(null);

  const categories = ['All', 'Skills', 'Education', 'Healthcare'];

  const projects = [
    {
      id: 1,
      category: 'Education',
      icon: <BookOpen className="w-8 h-8 text-brand-primary" />,
      title: "She Can Code Academy",
      subtitle: "Software Engineering & Tech Scholarships",
      desc: "Guiding young girls from underprivileged societies into stable, high-paying tech careers via full-stack coding syllabus and resume mentoring.",
      impact: "2,400+ Girls Graduated",
      metric: "92% Placement Rate",
      curriculum: [
        "Modern Frontend Engineering (HTML, CSS, React.js)",
        "Backend & Database Systems (Node.js, PostgreSQL)",
        "Version Control & Technical Collaboration (Git, Agile)",
        "1-on-1 Mock Technical Interviews & Career Grooming"
      ]
    },
    {
      id: 2,
      category: 'Skills',
      icon: <Scissors className="w-8 h-8 text-brand-rose" />,
      title: "Textile Crafting & Tailoring Hubs",
      subtitle: "Vocational Garment Operations & Business Startups",
      desc: "Providing heavy sewing hardware and design modules so women can design apparel, establish micro-boutiques, and achieve financial agency.",
      impact: "4,800+ Boutiques Funded",
      metric: "80% Independent Shop Owners",
      curriculum: [
        "Advanced Pattern Making & Garment Fitting",
        "Industrial Sewing Equipment Operations & Upkeep",
        "Business Accounting & Digital Ledger Bookkeeping",
        "Local Market Integration & E-Commerce Setups"
      ]
    },
    {
      id: 3,
      category: 'Healthcare',
      icon: <Stethoscope className="w-8 h-8 text-emerald-500" />,
      title: "Maternal Health & Hygiene Clinics",
      subtitle: "Grassroots Reproductive Support & Diagnostics",
      desc: "Mobilizing mobile medical vans and permanent hygiene camps to deliver diagnostic tests, vaccines, sanitary packs, and professional maternal care.",
      impact: "18,000+ Health Exams Conducted",
      metric: "0% Maternal Mortality in Covered Zones",
      curriculum: [
        "Primary Reproductive Health & Safe Motherhood Guidance",
        "Free Prenatal Diagnostic Ultrasounds & Vit-B Kits",
        "Sanitary Napkin Dispersal & Hygiene Education Camps",
        "Newborn Pediatric Health Checks & Immunization support"
      ]
    },
    {
      id: 4,
      category: 'Skills',
      icon: <Landmark className="w-8 h-8 text-brand-coral" />,
      title: "Microfinance & Village self-help loops",
      subtitle: "Credit Operations & Digital Banking Networks",
      desc: "Forming localized credit union clubs where rural women save capital, coordinate interest, and take zero-collateral micro-loans to start crop/dairy trades.",
      impact: "1,200+ Self-Help Groups Established",
      metric: "98% Loan Repayment Accountability",
      curriculum: [
        "Village Self-Help Group Structure & Coordinator Training",
        "Basic Accounting, Inter-loaning Ledger Bookkeeping",
        "Mobile UPI App operations & Merchant QR integrations",
        "Agri-business and Livestock Trade planning guides"
      ]
    },
    {
      id: 5,
      category: 'Education',
      icon: <BookOpen className="w-8 h-8 text-violet-500" />,
      title: "Gender Advocacy & Civil Rights Camps",
      subtitle: "Legal Literacy and Domestic Support Systems",
      desc: "Delivering dynamic legal training sessions and round-the-clock free advice lines to advocate against domestic abuse, wage discrimination, and forced marriage.",
      impact: "3,500+ Free Legal Cases Solved",
      metric: "100% Free Consultation Access",
      curriculum: [
        "Civil & Domestic Protection Rights Education",
        "Workplace Harassment Redressal Legal guidelines",
        "24/7 Telephone SOS Helpline operations",
        "Community Advocacy & Male Allyship Workshops"
      ]
    }
  ];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  const toggleExpand = (id) => {
    if (expandedCard === id) {
      setExpandedCard(null);
    } else {
      setExpandedCard(id);
    }
  };

  return (
    <PageWrapper>
      {/* 1. HERO HEADER */}
      <section className="relative py-12 md:py-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-72 h-72 rounded-full bg-brand-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[10%] right-[5%] w-72 h-72 rounded-full bg-brand-rose/5 blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto relative z-10 space-y-6">
          <span className="text-xs font-extrabold tracking-widest text-brand-rose dark:text-brand-rose-light uppercase">
            Our Initiatives
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
            Programs Restoring Agency
          </h1>
          <p className="text-slate-600 dark:text-slate-350 text-base sm:text-lg leading-relaxed font-normal">
            We operate highly localized programs that combine classroom education with functional tools to secure economic, physical, and legal autonomy.
          </p>
        </div>
      </section>

      {/* 2. CATEGORY TABS */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto flex items-center justify-center space-x-2 md:space-x-4 bg-slate-100 dark:bg-slate-800/50 p-2 rounded-full border border-slate-200/50 dark:border-brand-darkBg-border/30 w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setExpandedCard(null);
              }}
              className={`text-xs sm:text-sm font-semibold py-2 px-5 sm:px-6 rounded-full transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md font-bold'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 3. DYNAMIC INITIATIVE CARDS GRID */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                key={proj.id}
                layout
                className="p-8 rounded-3xl glass-card border border-slate-100 dark:border-brand-darkBg-border/40 text-left hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-4 bg-slate-100 dark:bg-slate-800/80 rounded-2xl w-fit">
                      {proj.icon}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest bg-brand-rose/10 dark:bg-brand-rose/25 text-brand-rose px-3.5 py-1.5 rounded-full">
                      {proj.category}
                    </span>
                  </div>

                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1">
                    {proj.subtitle}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4">
                    {proj.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed mb-6">
                    {proj.desc}
                  </p>

                  {/* Program Metrics Highlights */}
                  <div className="grid grid-cols-2 gap-4 py-4 px-5 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-brand-darkBg-border/30 mb-6">
                    <div>
                      <span className="text-[9px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider block">Gross Reach</span>
                      <strong className="text-sm font-black text-slate-950 dark:text-white leading-none">{proj.impact}</strong>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider block">Impact Metric</span>
                      <strong className="text-sm font-black text-brand-primary dark:text-brand-primary-light leading-none">{proj.metric}</strong>
                    </div>
                  </div>

                  {/* Expandable detailed curriculum */}
                  <AnimatePresence>
                    {expandedCard === proj.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden mb-6"
                      >
                        <h4 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider mb-3">
                          What We Implement & Study:
                        </h4>
                        <ul className="space-y-2 text-xs">
                          {proj.curriculum.map((item, index) => (
                            <li key={index} className="flex items-start space-x-2 text-slate-600 dark:text-slate-350 leading-relaxed">
                              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  onClick={() => toggleExpand(proj.id)}
                  className="w-full flex items-center justify-center space-x-2 py-3 border border-slate-200 dark:border-brand-darkBg-border/60 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 transition-colors"
                >
                  <span>{expandedCard === proj.id ? 'Collapse curriculum details' : 'View curriculum & metrics'}</span>
                  {expandedCard === proj.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </PageWrapper>
  );
};

export default Programs;
