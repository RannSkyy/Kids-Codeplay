import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Gamepad2, Compass, ShieldCheck, Star } from 'lucide-react';
import PhoneSimulator from './PhoneSimulator';

export default function Hero() {
  const scrollToSimulator = () => {
    const simulator = document.getElementById('simulator-anchor');
    if (simulator) {
      simulator.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden bg-gradient-to-b from-brand-blue-light/50 via-white to-slate-50">
      
      {/* Dynamic Background bubble shapes (representing playful floating elements) */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-brand-purple/40 rounded-full blur-2xl pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 right-10 w-48 h-48 bg-pink-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-36 h-36 bg-blue-100/50 rounded-full blur-2xl pointer-events-none animate-pulse duration-3000" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side Copy Column */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          
          {/* Sparkles pill promo banner */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-brand-purple border border-purple-200/50 px-4 py-2 rounded-full text-brand-purple-dark text-xs font-bold font-display uppercase tracking-wider mx-auto lg:mx-0 shadow-sm"
          >
            <Sparkles size={14} className="fill-brand-purple-dark text-brand-purple-dark animate-pulse" />
            Empowering Kids Through Code
          </motion.div>

          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl text-slate-800 font-bold font-display tracking-tight leading-none"
            >
              Let's turn your ideas into <span className="text-brand-blue relative">
                code
                <span className="absolute bottom-1 left-0 w-full h-2.5 bg-brand-blue/15 -z-10 rounded-full" />
              </span>, one fun challenge at a time!
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-500 font-medium text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Kids-CodePlay is an adventure game that makes learning programming concepts completely intuitive, gamified, and offline-friendly for children aged 5-12.
            </motion.p>
          </div>

          {/* Call to Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button
              onClick={scrollToSimulator}
              className="w-full sm:w-auto bg-brand-blue hover:bg-brand-blue-dark text-white font-display font-bold text-base px-8 py-4.5 rounded-full shadow-lg shadow-brand-blue/30 hover:shadow-brand-blue/40 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 group hover:scale-103"
            >
              <Gamepad2 size={20} className="group-hover:rotate-12 transition-transform" />
              Try App Simulator
            </button>

            <a
              href="#features"
              className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 font-display font-bold text-base px-8 py-4.5 rounded-full transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:border-brand-blue/30 hover:scale-103"
            >
              <Compass size={18} />
              See How It Works
            </a>
          </motion.div>

          {/* Quick trust metrics row */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100 max-w-lg mx-auto lg:mx-0"
          >
            <div className="text-center lg:text-left space-y-1">
              <span className="block text-2xl font-bold font-display text-slate-800 leading-none">4.9/5</span>
              <span className="block text-xs text-slate-400 font-medium">Parents rating</span>
            </div>
            <div className="text-center lg:text-left space-y-1 border-x border-slate-100 px-4">
              <span className="block text-2xl font-bold font-display text-slate-800 leading-none">50K+</span>
              <span className="block text-xs text-slate-400 font-medium">Active Code Explorers</span>
            </div>
            <div className="text-center lg:text-left space-y-1">
              <span className="block text-2xl font-bold font-display text-slate-800 leading-none">100%</span>
              <span className="block text-xs text-slate-400 font-medium">Safe & Ad-Free</span>
            </div>
          </motion.div>

        </div>

        {/* Right Side Simulator Column */}
        <div id="simulator-anchor" className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <PhoneSimulator />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
