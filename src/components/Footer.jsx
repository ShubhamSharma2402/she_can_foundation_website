import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Facebook, Instagram, Twitter, Linkedin, Heart } from 'lucide-react';

const Footer = ({ setCurrentPage }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="relative bg-slate-900 text-slate-400 border-t border-slate-800/80 z-10 pt-16 pb-8">
      {/* Background Subtle Blob */}
      <div className="absolute right-10 bottom-10 w-96 h-96 rounded-full bg-brand-primary/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="flex flex-col space-y-6">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="w-10 h-10 rounded-full overflow-hidden border border-brand-rose/20 bg-slate-800">
                <img 
                  src="/logo.jpg" 
                  alt="She Can Foundation Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-brand-primary-light via-brand-rose to-brand-coral uppercase">
                  SHE CAN
                </span>
                <span className="text-[8px] font-bold tracking-[0.25em] text-slate-500 uppercase -mt-1">
                  FOUNDATION
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Empowering women through structured educational opportunities, practical skills, primary healthcare, and financial independent ventures.
            </p>
            {/* Social Icons */}
            <div className="flex items-center space-x-4">
              <a href="#" className="p-2 bg-slate-800 hover:bg-brand-rose hover:text-white rounded-full transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-brand-rose hover:text-white rounded-full transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-brand-rose hover:text-white rounded-full transition-all duration-300">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-brand-rose hover:text-white rounded-full transition-all duration-300">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-6 tracking-wider uppercase">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => setCurrentPage('home')} className="hover:text-white transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('about')} className="hover:text-white transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('programs')} className="hover:text-white transition-colors">
                  Our Initiatives
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('join')} className="hover:text-white transition-colors">
                  Join As Volunteer
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('donate')} className="hover:text-white transition-colors">
                  Donate Support
                </button>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-white font-bold text-base mb-6 tracking-wider uppercase">
              Get in Touch
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-brand-rose shrink-0 mt-0.5" />
                <span>124 Empowerment Blvd, Sector 8, Innovation Hub, New Delhi, 110001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-brand-rose shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-brand-rose shrink-0" />
                <span>contact@shecanfoundation.org</span>
              </li>
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div>
            <h3 className="text-white font-bold text-base mb-6 tracking-wider uppercase">
              Stay Updated
            </h3>
            <p className="text-sm text-slate-400 mb-4">
              Subscribe to our monthly newsletter to receive inspiring stories and updates about our grassroots impacts.
            </p>
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-800 text-white rounded-full px-5 py-3 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-brand-rose border border-slate-700/60 placeholder:text-slate-500"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 p-2 bg-brand-rose hover:bg-brand-rose-dark rounded-full text-white transition-all active:scale-90"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            {subscribed && (
              <span className="block mt-2 text-xs font-semibold text-emerald-400 transition-all duration-300">
                Thank you! You have successfully subscribed.
              </span>
            )}
          </div>

        </div>

        {/* Bottom bar */}
        <div className="h-[1px] bg-slate-850 border-b border-slate-800/80 my-8" />
        
        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} She Can Foundation. All rights reserved.</p>
          <div className="flex items-center space-x-1 mt-4 md:mt-0">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-brand-rose fill-brand-rose" />
            <span>for a more inclusive tomorrow.</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
