import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Shield, Gift, RefreshCw, CreditCard, Landmark, Compass } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

const Donate = () => {
  const [selectedTier, setSelectedTier] = useState(50); // Default to $50
  const [customValue, setCustomValue] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);

  const tiers = [
    {
      amount: 25,
      title: "Health Champion",
      desc: "Provides one full sanitary hygiene pack and reproductive clinical test camp support for a pregnant woman.",
      perk: "Mailed sanitary ledger report"
    },
    {
      amount: 50,
      title: "Education Ally",
      desc: "Funds academic textbooks, course folders, stationery, and local evening tutoring support for a girl for three months.",
      perk: "A hand-written digital thank card"
    },
    {
      amount: 100,
      title: "Tech Sponsor",
      desc: "Procures a modern student learning laptop and standard internet subscription package for the Code Academy.",
      perk: "Quarterly student coding review log"
    },
    {
      amount: 250,
      title: "Boutique Catalyst",
      desc: "Sponsors one heavy mechanical sewing machine, basic fabric supplies, and e-commerce training for a tailoring graduate.",
      perk: "Direct boutique launch invitation"
    }
  ];

  const handleTierClick = (amount) => {
    setSelectedTier(amount);
    setCustomValue('');
  };

  const handleCustomChange = (e) => {
    const value = e.target.value;
    if (value === '' || /^[0-9\b]+$/.test(value)) {
      setCustomValue(value);
      setSelectedTier('custom');
    }
  };

  const handleDonate = (e) => {
    e.preventDefault();
    const finalAmount = selectedTier === 'custom' ? Number(customValue) : selectedTier;
    if (!finalAmount || finalAmount <= 0) return;

    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setDone(true);
    }, 2000);
  };

  const resetDonation = () => {
    setDone(false);
    setSelectedTier(50);
    setCustomValue('');
  };

  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10 text-left">
        
        {/* 1. HERO HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold tracking-widest text-brand-rose dark:text-brand-rose-light uppercase">
            Make an Impact
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
            Fuel the Livelihood Revolution
          </h1>
          <p className="text-slate-600 dark:text-slate-350 text-sm sm:text-base leading-relaxed">
            Every contribution directly provides coding libraries, sanitary protections, or boutique machinery. Let's create permanent self-reliance.
          </p>
        </div>

        {/* Dynamic transaction completed screen */}
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="p-8 sm:p-12 rounded-3xl glass-card border border-slate-100 dark:border-brand-darkBg-border/40 text-center max-w-xl mx-auto flex flex-col items-center shadow-2xl"
            >
              <div className="p-4 bg-emerald-50 dark:bg-emerald-500/10 rounded-full mb-6">
                <Heart className="w-16 h-16 text-emerald-500 fill-emerald-500" />
              </div>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2">
                Transaction Successful!
              </h2>
              <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-rose mb-6">
                Sponsorship Amount: ${selectedTier === 'custom' ? customValue : selectedTier} USD
              </span>
              <p className="text-slate-650 dark:text-slate-350 text-xs sm:text-sm leading-relaxed mb-8 max-w-md">
                Thank you! Your transaction completed securely. 100% of these funds are being routed directly to resource procurement managers. An official tax deduction ledger receipt has been emailed to you.
              </p>
              
              <button
                onClick={resetDonation}
                className="px-8 py-3.5 rounded-full btn-gradient font-bold text-sm shadow-md"
              >
                Sponsor Another Initiative
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Left Column: Tiers Selection Cards */}
              <div className="lg:col-span-7 space-y-6">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">
                  Select Donation Tier
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {tiers.map((tier) => (
                    <div
                      key={tier.amount}
                      onClick={() => handleTierClick(tier.amount)}
                      className={`p-6 rounded-3xl cursor-pointer border text-left flex flex-col justify-between transition-all duration-300 ${
                        selectedTier === tier.amount
                          ? 'bg-slate-900 dark:bg-white border-slate-950 dark:border-white shadow-xl scale-[1.02]'
                          : 'glass-card border-slate-100 dark:border-brand-darkBg-border/40 hover:scale-[1.01]'
                      }`}
                    >
                      <div>
                        <span className={`text-3xl font-black ${selectedTier === tier.amount ? 'text-brand-rose' : 'text-slate-900 dark:text-white'}`}>
                          ${tier.amount}
                        </span>
                        <h3 className={`text-base font-black uppercase tracking-wider mt-2 mb-3 ${selectedTier === tier.amount ? 'text-white dark:text-slate-900' : 'text-slate-800 dark:text-slate-250'}`}>
                          {tier.title}
                        </h3>
                        <p className={`text-xs leading-relaxed mb-4 ${selectedTier === tier.amount ? 'text-slate-300 dark:text-slate-650' : 'text-slate-500 dark:text-slate-400'}`}>
                          {tier.desc}
                        </p>
                      </div>

                      <div className={`p-2.5 rounded-xl text-[10px] font-bold text-center border ${
                        selectedTier === tier.amount
                          ? 'bg-white/10 dark:bg-slate-900/5 border-white/20 dark:border-slate-200/20 text-white dark:text-slate-850'
                          : 'bg-slate-50 dark:bg-slate-800/40 border-slate-100 dark:border-slate-800 text-brand-primary dark:text-brand-primary-light'
                      }`}>
                        Included Perk: {tier.perk}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Custom input tier card */}
                <div
                  onClick={() => handleTierClick('custom')}
                  className={`p-6 rounded-3xl cursor-pointer border text-left flex flex-col justify-between transition-all duration-300 ${
                    selectedTier === 'custom'
                      ? 'bg-slate-900 dark:bg-white border-slate-950 dark:border-white shadow-xl scale-[1.02]'
                      : 'glass-card border-slate-100 dark:border-brand-darkBg-border/40 hover:scale-[1.01]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between mb-4 gap-4">
                    <div>
                      <h3 className={`text-lg font-black uppercase tracking-wider ${selectedTier === 'custom' ? 'text-white dark:text-slate-900' : 'text-slate-800 dark:text-white'}`}>
                        Custom Empowerment
                      </h3>
                      <p className={`text-xs leading-relaxed ${selectedTier === 'custom' ? 'text-slate-300 dark:text-slate-650' : 'text-slate-500 dark:text-slate-400'}`}>
                        Enter custom dollars amount to sponsor a specific camp or rural initiative.
                      </p>
                    </div>
                    <div className="relative w-40 shrink-0">
                      <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sm font-black text-slate-400">$</span>
                      <input
                        type="text"
                        value={customValue}
                        onChange={handleCustomChange}
                        className={`w-full rounded-2xl pl-8 pr-12 py-3.5 focus:outline-none text-sm font-black transition-all ${
                          selectedTier === 'custom'
                            ? 'bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-950 border border-white/10 dark:border-slate-200'
                            : 'bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100'
                        }`}
                        placeholder="Amount"
                      />
                      <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-xs font-bold text-slate-450">USD</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: Dynamic Payment selector & Summary */}
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <div className="p-8 rounded-3xl glass-card border border-slate-100 dark:border-brand-darkBg-border/40 shadow-xl">
                  <h3 className="text-xl font-black text-slate-900 dark:text-white mb-6">
                    Sponsorship Checkout
                  </h3>

                  {/* Summary rows */}
                  <div className="space-y-4 pb-6 border-b border-slate-100 dark:border-brand-darkBg-border/40 mb-6 text-sm">
                    <div className="flex justify-between text-slate-550 dark:text-slate-400">
                      <span>Sponsorship Tier</span>
                      <span className="font-bold">
                        {selectedTier === 'custom' ? 'Custom Catalyst' : tiers.find(t => t.amount === selectedTier)?.title || 'Allied Partner'}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-850 dark:text-white font-extrabold text-base">
                      <span>Total Dollars</span>
                      <span className="text-brand-rose">
                        ${selectedTier === 'custom' ? customValue || '0' : selectedTier} USD
                      </span>
                    </div>
                  </div>

                  {/* Payment Select */}
                  <div className="space-y-3 mb-8">
                    <span className="text-xs font-bold text-slate-450 uppercase tracking-widest block mb-1">
                      Choose Secure Channel
                    </span>
                    
                    <div
                      onClick={() => setPaymentMethod('credit')}
                      className={`p-4 rounded-2xl cursor-pointer border flex items-center space-x-3.5 transition-all ${
                        paymentMethod === 'credit'
                          ? 'border-brand-rose bg-brand-rose/5 text-brand-rose dark:text-brand-rose-light'
                          : 'border-slate-150 dark:border-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850/40'
                      }`}
                    >
                      <CreditCard className="w-5 h-5 shrink-0" />
                      <span className="text-sm font-bold">Credit / Debit Card</span>
                    </div>

                    <div
                      onClick={() => setPaymentMethod('upi')}
                      className={`p-4 rounded-2xl cursor-pointer border flex items-center space-x-3.5 transition-all ${
                        paymentMethod === 'upi'
                          ? 'border-brand-rose bg-brand-rose/5 text-brand-rose dark:text-brand-rose-light'
                          : 'border-slate-150 dark:border-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850/40'
                      }`}
                    >
                      <Landmark className="w-5 h-5 shrink-0" />
                      <span className="text-sm font-bold">Digital UPI / Net Banking</span>
                    </div>

                    <div
                      onClick={() => setPaymentMethod('paypal')}
                      className={`p-4 rounded-2xl cursor-pointer border flex items-center space-x-3.5 transition-all ${
                        paymentMethod === 'paypal'
                          ? 'border-brand-rose bg-brand-rose/5 text-brand-rose dark:text-brand-rose-light'
                          : 'border-slate-150 dark:border-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850/40'
                      }`}
                    >
                      <Compass className="w-5 h-5 shrink-0" />
                      <span className="text-sm font-bold">PayPal Global checkout</span>
                    </div>
                  </div>

                  {/* Submit Transaction Button */}
                  <form onSubmit={handleDonate}>
                    <button
                      type="submit"
                      disabled={processing || (selectedTier === 'custom' && !customValue)}
                      className="w-full py-4 rounded-2xl btn-gradient-coral font-bold text-sm tracking-wider flex items-center justify-center space-x-2 hover:shadow-xl active:scale-[0.98] transition-transform duration-200"
                    >
                      {processing ? (
                        <>
                          <RefreshCw className="w-5 h-5 animate-spin" />
                          <span>Routing Secure Payment...</span>
                        </>
                      ) : (
                        <>
                          <Gift className="w-5 h-5 fill-white/10" />
                          <span>Complete Secure Gift</span>
                        </>
                      )}
                    </button>
                  </form>

                  <div className="flex items-center space-x-2.5 justify-center mt-6 text-[10px] text-slate-450 dark:text-slate-500 font-semibold uppercase tracking-wider">
                    <Shield className="w-4 h-4 text-emerald-500" />
                    <span>256-bit SSL Bank Encryption Secured</span>
                  </div>

                </div>
              </div>

            </div>
          )}
        </AnimatePresence>

      </div>
    </PageWrapper>
  );
};

export default Donate;
