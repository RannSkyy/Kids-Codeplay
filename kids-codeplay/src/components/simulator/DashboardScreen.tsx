import React from 'react';
import { motion } from 'motion/react';
import { Bell, Star, Home, Compass, User, Play, Sparkles } from 'lucide-react';

interface DashboardScreenProps {
  onNavigate: (screen: 'welcome' | 'dashboard' | 'game' | 'progress' | 'profile' | 'success') => void;
  starsCount: number;
}

export default function DashboardScreen({ onNavigate, starsCount }: DashboardScreenProps) {
  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden select-none">
      {/* Wave Header */}
      <div className="bg-brand-blue pt-8 pb-10 px-5 rounded-b-[2.5rem] shadow-md shadow-brand-blue/10 relative">
        <div className="flex justify-between items-center text-white">
          <div className="space-y-1">
            <h2 className="text-xl font-bold flex items-center gap-1.5 font-display text-white">
              Hello Star <span className="animate-wiggle inline-block">👋</span>
            </h2>
            <p className="text-white/80 text-xs font-medium">Ready to code today?</p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Stars Count Pill */}
            <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 text-sm font-semibold border border-white/20">
              <span className="text-base">{starsCount}</span>
              <Star size={16} className="text-brand-yellow fill-brand-yellow" />
            </div>
            
            {/* Notifications and Profile Avatar */}
            <button className="p-1.5 hover:bg-white/10 rounded-full transition-colors relative">
              <Bell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-brand-pink rounded-full" />
            </button>
            
            <button 
              onClick={() => onNavigate('profile')} 
              className="w-9 h-9 rounded-full bg-white border-2 border-white overflow-hidden shadow-sm hover:scale-105 transition-transform"
            >
              {/* Cute digital female coder avatar */}
              <svg viewBox="0 0 100 100" className="w-full h-full bg-indigo-100">
                <circle cx="50" cy="50" r="40" fill="#FDBA74" />
                <path d="M50 18 C38 18 30 26 30 38 C30 42 32 46 32 46 C32 46 26 50 26 56 C26 62 30 64 30 64 L70 64 C70 64 74 62 74 56 C74 50 68 46 68 46 C68 46 70 42 70 38 C70 26 62 18 50 18 Z" fill="#6D28D9" /> {/* Hair */}
                <circle cx="50" cy="46" r="18" fill="#FDBA74" /> {/* Face */}
                {/* Hair bang */}
                <path d="M35 34 C42 26 58 26 65 34 C60 30 40 30 35 34 Z" fill="#5B21B6" />
                <circle cx="44" cy="45" r="2.5" fill="#1F2937" /> {/* Eye */}
                <circle cx="56" cy="45" r="2.5" fill="#1F2937" /> {/* Eye */}
                {/* Glasses */}
                <circle cx="44" cy="45" r="6" fill="none" stroke="#EF4444" strokeWidth="2" />
                <circle cx="56" cy="45" r="6" fill="none" stroke="#EF4444" strokeWidth="2" />
                <line x1="50" y1="45" x2="50" y2="45" stroke="#EF4444" strokeWidth="2" />
                <path d="M46 54 Q50 58 54 54" stroke="#1F2937" strokeWidth="2" strokeLinecap="round" fill="none" /> {/* Smile */}
                <path d="M28 85 C28 72 38 68 50 68 C62 68 72 72 72 85 Z" fill="#3B82F6" /> {/* Shirt */}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable Container */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 custom-scrollbar">
        
        {/* Banner: Tap a block to start a new quest */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-brand-blue-light border-2 border-brand-blue/20 rounded-3xl p-4 flex justify-between items-center relative overflow-hidden shadow-sm"
        >
          <div className="space-y-3 max-w-[55%] z-10">
            <p className="text-slate-700 text-xs font-semibold leading-relaxed font-display">
              Tap a block to start a new quest-fun awaits you!
            </p>
            <button
              onClick={() => onNavigate('game')}
              className="bg-amber-400 hover:bg-amber-500 text-slate-800 font-display font-semibold text-xs px-4 py-2.5 rounded-xl shadow-md shadow-amber-400/20 active:scale-95 transition-all duration-150 flex items-center gap-1 cursor-pointer"
            >
              <Play size={12} fill="currentColor" />
              Play Game
            </button>
          </div>

          {/* Mini SVG: Kids coding illustration */}
          <div className="w-[40%] h-24 flex items-center justify-center">
            <svg viewBox="0 0 120 100" className="w-full h-full">
              <rect x="25" y="60" width="70" height="8" rx="2" fill="#E2E8F0" />
              <rect x="40" y="35" width="40" height="28" rx="3" fill="#475569" />
              <rect x="43" y="38" width="34" height="22" rx="1" fill="#10B981" />
              <rect x="55" y="63" width="10" height="15" fill="#94A3B8" />
              <ellipse cx="60" cy="78" rx="12" ry="3" fill="#64748B" />
              {/* Cute little cat ears/details on laptop */}
              <polygon points="45,35 50,30 52,35" fill="#475569" />
              <polygon points="75,35 70,30 68,35" fill="#475569" />
              {/* Floating sparks */}
              <circle cx="30" cy="25" r="4" fill="#FBC02D" className="animate-ping" />
              <circle cx="90" cy="40" r="3" fill="#EC4899" />
            </svg>
          </div>
        </motion.div>

        {/* Purple Banner: You're just 3 stars away */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-brand-purple border border-purple-200 rounded-3xl p-4 flex gap-4 items-center shadow-sm"
        >
          {/* Avatar holding books */}
          <div className="w-14 h-14 shrink-0 rounded-full bg-white overflow-hidden flex items-center justify-center border border-purple-100">
            <svg viewBox="0 0 80 80" className="w-11 h-11">
              <circle cx="40" cy="40" r="28" fill="#FDBA74" />
              {/* Hair */}
              <path d="M40 12 C28 12 22 20 22 30 C22 35 24 38 24 38 C24 38 18 42 18 48 C18 54 22 56 22 56 L58 56 C58 56 62 54 62 48 C62 42 56 38 56 38 C56 38 58 35 58 30 C58 20 52 12 40 12 Z" fill="#B45309" />
              <circle cx="40" cy="38" r="14" fill="#FDBA74" />
              {/* Face */}
              <circle cx="35" cy="36" r="1.5" fill="#1F2937" />
              <circle cx="45" cy="36" r="1.5" fill="#1F2937" />
              <path d="M37 44 Q40 48 43 44" stroke="#1F2937" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              {/* Shirt */}
              <path d="M22 68 C22 58 30 54 40 54 C50 54 58 58 58 68 Z" fill="#EF4444" />
              {/* Stack of books representation */}
              <rect x="25" y="58" width="30" height="6" fill="#3B82F6" rx="1" />
              <rect x="27" y="64" width="26" height="5" fill="#F59E0B" rx="1" />
            </svg>
          </div>

          <div className="flex-1 space-y-2">
            <p className="text-slate-700 text-xs font-semibold leading-relaxed font-display">
              You're just 3 stars away from your next level-let's get coding!
            </p>
            <button
              onClick={() => onNavigate('progress')}
              className="bg-brand-blue hover:bg-brand-blue-dark text-white font-display font-semibold text-xs px-3.5 py-1.5 rounded-lg active:scale-95 transition-all cursor-pointer"
            >
              Start Lesson
            </button>
          </div>
        </motion.div>

        {/* Pink Banner: Choose a lesson below */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-pink-100 border border-pink-200 rounded-3xl p-4 flex gap-4 items-center shadow-sm relative overflow-hidden"
        >
          {/* Wave background decor */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-pink-200/40 rounded-full blur-xl pointer-events-none" />

          <div className="flex-1 space-y-2 z-10">
            <h4 className="text-[#ec4899] font-display font-semibold text-xs uppercase tracking-wider">
              badge challenge
            </h4>
            <p className="text-slate-700 text-xs font-semibold leading-relaxed font-display">
              Choose a lesson below and earn your next badge!
            </p>
            <button
              onClick={() => onNavigate('game')}
              className="bg-pink-500 hover:bg-pink-600 text-white font-display font-semibold text-xs px-3.5 py-1.5 rounded-lg active:scale-95 transition-all cursor-pointer"
            >
              Continue Lesson
            </button>
          </div>

          {/* Coder avatar sitting in hoodie */}
          <div className="w-14 h-14 shrink-0 rounded-full bg-white overflow-hidden flex items-center justify-center border border-pink-100">
            <svg viewBox="0 0 80 80" className="w-11 h-11">
              {/* Cute coder wearing purple hoodie */}
              <circle cx="40" cy="40" r="28" fill="#FDBA74" />
              {/* Hood */}
              <circle cx="40" cy="38" r="18" fill="#7C3AED" />
              <circle cx="40" cy="38" r="13" fill="#FDBA74" />
              {/* Eyes and face */}
              <circle cx="35" cy="36" r="1.5" fill="#1F2937" />
              <circle cx="45" cy="36" r="1.5" fill="#1F2937" />
              <path d="M37 42 Q40 45 43 42" stroke="#1F2937" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              {/* Hoodie collar details */}
              <path d="M40 50 L36 56 L44 56 Z" fill="#7C3AED" />
              {/* Laptop mock in front */}
              <path d="M22 68 L58 68 L54 52 L26 52 Z" fill="#1E293B" opacity="0.8" />
              <rect x="28" y="54" width="24" height="11" fill="#60A5FA" />
            </svg>
          </div>
        </motion.div>

        {/* Fast level map link block */}
        <div 
          onClick={() => onNavigate('progress')}
          className="border-2 border-dashed border-slate-200 hover:border-brand-blue/50 rounded-2xl p-3 text-center cursor-pointer transition-colors group"
        >
          <p className="text-slate-400 group-hover:text-brand-blue text-xs font-semibold flex items-center justify-center gap-1.5 font-display">
            <Compass size={14} className="animate-spin duration-3000" />
            View Adventure Progress Map
          </p>
        </div>

      </div>

      {/* Bottom Navigation Menu (matching style from picture: white curve with blue icons) */}
      <div className="bg-white border-t border-slate-100 h-16 flex justify-around items-center px-4 relative">
        {/* Selected navigation icon gets floating wave indicator in layout, or clean highlight */}
        <button 
          onClick={() => onNavigate('dashboard')}
          className="flex flex-col items-center gap-0.5 text-brand-blue"
        >
          <Home size={20} className="fill-brand-blue/15" />
          <span className="text-[10px] font-bold font-display">Home</span>
        </button>

        <button 
          onClick={() => onNavigate('progress')}
          className="flex flex-col items-center gap-0.5 text-slate-400 hover:text-brand-blue transition-colors"
        >
          <Compass size={20} />
          <span className="text-[10px] font-bold font-display">Progress</span>
        </button>

        <button 
          onClick={() => onNavigate('profile')}
          className="flex flex-col items-center gap-0.5 text-slate-400 hover:text-brand-blue transition-colors"
        >
          <User size={20} />
          <span className="text-[10px] font-bold font-display">Profile</span>
        </button>
      </div>
    </div>
  );
}
