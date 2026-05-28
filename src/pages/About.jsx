import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Heart, Shield, Award, Users, BookOpen } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const About = () => {
  const milestones = [
    {
      year: "2018",
      title: "The Humble Seed",
      desc: "Founded in New Delhi by Dr. Aisha Sen with a single mobile health van and a laptop training group of 10 young girls."
    },
    {
      year: "2020",
      title: "Rapid Expansion",
      desc: "Launched our dedicated training centers across three states, providing physical reproductive health and basic vocational sewing hubs."
    },
    {
      year: "2022",
      title: "The Tech Revolution",
      desc: "Introduced the 'She Can Code' software developer scholarship. Partnered with 15 corporate tech sponsors to guarantee job placements."
    },
    {
      year: "2024",
      title: "Village Adaptation Loop",
      desc: "Expanded grassroots microfinance modules to 150+ village self-help groups, empowering over 10,000+ women to launch local ventures."
    },
    {
      year: "2026",
      title: "Global Impact Summit",
      desc: "Celebrating 15,000+ impacted stories, expanding virtual skill courses to East Africa and South-East Asia."
    }
  ];

  const team = [
    {
      name: "Dr. Aisha Sen",
      role: "CEO & Founder",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400",
      bio: "Former WHO health officer and social enterprise advocate with 15+ years of developmental field research."
    },
    {
      name: "Sarah Jenkins",
      role: "Chief Operating Officer",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=400",
      bio: "Ex-strategy consultant specializing in building high-scale organizational pipelines and partnership loops."
    },
    {
      name: "Priya Nair",
      role: "Programs Director",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=400",
      bio: "Grassroots community planner who has designed vocational and literacy courses in over 200 rural districts."
    },
    {
      name: "Dr. Maryam Lopez",
      role: "Healthcare Lead",
      image: "https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&q=80&w=400&h=400",
      bio: "Obstetrician committed to bringing robust sanitary hygiene, vaccines, and maternal guidance camps to remote regions."
    }
  ];

  const values = [
    {
      icon: <Users className="w-6 h-6 text-brand-primary" />,
      title: "Inclusivity First",
      desc: "Embracing diversity across backgrounds, locations, and social layers to guarantee equal assistance opportunities."
    },
    {
      icon: <Heart className="w-6 h-6 text-brand-rose" />,
      title: "Radical Compassion",
      desc: "Listening with active empathy and tailoring support modules around the real lived-experiences of women."
    },
    {
      icon: <Award className="w-6 h-6 text-brand-coral" />,
      title: "Sustainability Loop",
      desc: "Going beyond short-term handouts. We build structural competencies that guarantee long-term self-reliance."
    },
    {
      icon: <Shield className="w-6 h-6 text-emerald-500" />,
      title: "Audit Transparency",
      desc: "Guaranteeing absolute integrity in funding allocation. Every dollar is tracked and audited publicly."
    }
  ];

  return (
    <PageWrapper>
      {/* 1. HERO HEADER */}
      <section className="relative py-12 md:py-20 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-72 h-72 rounded-full bg-brand-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[10%] right-[5%] w-72 h-72 rounded-full bg-brand-rose/5 blur-3xl pointer-events-none" />
        
        <div className="max-w-3xl mx-auto relative z-10 space-y-6">
          <span className="text-xs font-extrabold tracking-widest text-brand-rose dark:text-brand-rose-light uppercase">
            Our Purpose
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
            Rewriting the Story of Opportunity
          </h1>
          <p className="text-slate-600 dark:text-slate-350 text-base sm:text-lg leading-relaxed font-normal">
            She Can Foundation is a registered global non-profit organization dedicated to unlocking the limitless capability of women who are ready to build a better future.
          </p>
        </div>
      </section>

      {/* 2. MISSION & VISION */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="p-8 md:p-12 rounded-3xl glass-card border border-slate-100 dark:border-brand-darkBg-border/40 text-left flex flex-col space-y-6 relative overflow-hidden">
            <div className="absolute right-[-20px] bottom-[-20px] w-48 h-48 rounded-full bg-brand-primary/5 blur-2xl" />
            <div className="p-4 bg-brand-primary/10 rounded-2xl w-fit">
              <Target className="w-8 h-8 text-brand-primary" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Our Mission</h2>
            <p className="text-slate-600 dark:text-slate-350 text-sm sm:text-base leading-relaxed">
              To dismantle local systemic inequalities by equipping women with practical digital skills, vocational trades, reproductive healthcare awareness, and micro-financing resources to take control of their own livelihood journeys.
            </p>
          </div>

          {/* Vision Card */}
          <div className="p-8 md:p-12 rounded-3xl glass-card border border-slate-100 dark:border-brand-darkBg-border/40 text-left flex flex-col space-y-6 relative overflow-hidden">
            <div className="absolute right-[-20px] bottom-[-20px] w-48 h-48 rounded-full bg-brand-rose/5 blur-2xl" />
            <div className="p-4 bg-brand-rose/10 rounded-2xl w-fit">
              <Compass className="w-8 h-8 text-brand-rose" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Our Vision</h2>
            <p className="text-slate-600 dark:text-slate-350 text-sm sm:text-base leading-relaxed">
              An equal, vibrant world where gender is never a barrier to pursuing knowledge, acquiring primary health protection, or founding independent economic ventures that uplift local communities.
            </p>
          </div>
        </div>
      </section>

      {/* 3. JOURNEY TIMELINE */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-brand-darkBg/20 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-extrabold tracking-widest text-brand-rose dark:text-brand-rose-light uppercase">
              Our Journey
            </span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-3">
              How We Grown
            </h2>
          </div>

          {/* Timeline Nodes */}
          <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 md:ml-32 pl-8 md:pl-12 space-y-12">
            {milestones.map((mile, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Year Indicator (Desktop only) */}
                <div className="absolute left-[-150px] top-1 hidden md:block w-24 text-right">
                  <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-rose">
                    {mile.year}
                  </span>
                </div>

                {/* Timeline node bullet */}
                <div className="absolute left-[-41px] top-1.5 w-6 h-6 rounded-full border-4 border-slate-50 dark:border-[#0f172a] bg-brand-rose shadow-md flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>

                <div className="p-6 sm:p-8 rounded-3xl glass-card border border-slate-100 dark:border-brand-darkBg-border/40 text-left">
                  {/* Year (Mobile display) */}
                  <span className="inline-block md:hidden text-base font-black text-brand-rose mb-2">
                    {mile.year}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-850 dark:text-white mb-2">
                    {mile.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-350 text-sm leading-relaxed">
                    {mile.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CORE VALUES GRID */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold tracking-widest text-brand-rose dark:text-brand-rose-light uppercase">
              Our Compass
            </span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-3">
              Core Principles We Live By
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => (
              <motion.div
                key={idx}
                className="p-8 rounded-3xl glass-card border border-slate-100 dark:border-brand-darkBg-border/45 text-left flex flex-col space-y-4 hover:scale-[1.03] transition-transform duration-300"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <div className="p-3 bg-slate-100 dark:bg-slate-800/80 rounded-2xl w-fit">
                  {val.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {val.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-350 text-xs sm:text-sm leading-relaxed">
                  {val.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TEAM BOARD */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-brand-darkBg/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-extrabold tracking-widest text-brand-rose dark:text-brand-rose-light uppercase">
              The Dreamers
            </span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-3">
              Meet the Leadership Team
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                className="group relative rounded-3xl overflow-hidden glass-card border border-slate-100 dark:border-brand-darkBg-border/40 text-left hover:shadow-2xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-slate-800">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent opacity-90" />
                  
                  {/* Bio Hover overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end text-white transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] font-bold text-brand-rose uppercase tracking-widest mb-1">
                      {member.role}
                    </span>
                    <h3 className="text-lg font-black tracking-wide text-white mb-2">
                      {member.name}
                    </h3>
                    <p className="text-[11px] text-slate-300 leading-relaxed max-h-0 group-hover:max-h-20 overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-300">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

export default About;
