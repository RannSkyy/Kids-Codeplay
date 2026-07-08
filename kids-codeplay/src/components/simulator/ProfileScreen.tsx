import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Target, Heart, Puzzle, BookOpen, Layers, Award, Home, Compass, User, Share2 } from 'lucide-react';

interface ProfileScreenProps {
  onBack: () => void;
  onNavigate: (screen: 'welcome' | 'dashboard' | 'game' | 'progress' | 'profile' | 'success') => void;
}

export default function ProfileScreen({ onBack, onNavigate }: ProfileScreenProps) {
  
  // High-fidelity statistics matching Screen 5 from reference image
  const stats = [
    { id: 1, label: 'First Try', value: '20', icon: <Target className="text-red-500" size={24} />, bg: 'bg-red-50 border-red-100' },
    { id: 2, label: 'Helps Made', value: '9', icon: <Heart className="text-pink-500 fill-pink-50" size={24} />, bg: 'bg-pink-50 border-pink-100' },
    { id: 3, label: 'Hints Given', value: '3', icon: <Puzzle className="text-amber-500" size={24} />, bg: 'bg-amber-50 border-amber-100' },
    { id: 4, label: 'Areas Completed', value: '1', icon: <BookOpen className="text-orange-500" size={24} />, bg: 'bg-orange-50 border-orange-100' },
    { id: 5, label: 'Completed Stage', value: '3', icon: <Layers className="text-emerald-500" size={24} />, bg: 'bg-emerald-50 border-emerald-100' },
    { id: 6, label: 'Badge', value: '15', icon: <Award className="text-indigo-500 fill-indigo-50" size={24} />, bg: 'bg-indigo-50 border-indigo-100' },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50 relative select-none">
      
      {/* Top wavy blue header profile backdrop */}
      <div className="bg-brand-blue pt-4 pb-12 px-4 rounded-b-[2.5rem] relative flex flex-col items-center">
        <div className="w-full flex justify-between items-center text-white mb-2">
          <button 
            onClick={onBack}
            className="p-1.5 hover:bg-white/10 rounded-full text-white transition-colors cursor-pointer"
          >
            <ArrowLeft size={18} />
          </button>
          <span className="font-display font-bold text-white text-base">Profile</span>
          <button className="p-1.5 hover:bg-white/10 rounded-full text-white transition-colors">
            <Share2 size={16} />
          </button>
        </div>

        {/* Floating Profile Avatar Container with glowing backdrop rings */}
        <div className="relative mt-2">
          {/* Glowing rings */}
          <div className="absolute inset-0 bg-white/20 rounded-full blur-md -m-1 animate-pulse" />
          <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-lg -m-3" />
          
          <div className="w-20 h-20 rounded-full bg-white border-4 border-white overflow-hidden shadow-md relative z-10">
            {/* Cute Stephanie portrait */}
            <svg viewBox="0 0 100 100" className="w-full h-full bg-indigo-100">
              <circle cx="50" cy="50" r="40" fill="#FDBA74" />
              {/* Hair */}
              <path d="M50 18 C38 18 30 26 30 38 C30 42 32 46 32 46 C32 46 26 50 26 56 C26 62 30 64 30 64 L70 64 C70 64 74 62 74 56 C74 50 68 46 68 46 C68 46 70 42 70 38 C70 26 62 18 50 18 Z" fill="#6D28D9" />
              <circle cx="50" cy="46" r="18" fill="#FDBA74" />
              <path d="M35 34 C42 26 58 26 65 34 C60 30 40 30 35 34 Z" fill="#5B21B6" />
              <circle cx="44" cy="45" r="2.5" fill="#1F2937" />
              <circle cx="56" cy="45" r="2.5" fill="#1F2937" />
              <circle cx="44" cy="45" r="6" fill="none" stroke="#EF4444" strokeWidth="2" />
              <circle cx="56" cy="45" r="6" fill="none" stroke="#EF4444" strokeWidth="2" />
              <line x1="50" y1="45" x2="50" y2="45" stroke="#EF4444" strokeWidth="2" />
              <path d="M46 54 Q50 58 54 54" stroke="#1F2937" strokeWidth="2" strokeLinecap="round" fill="none" />
              <path d="M28 85 C28 72 38 68 50 68 C62 68 72 72 72 85 Z" fill="#3B82F6" />
            </svg>
          </div>
        </div>

        {/* Profile Name & Title */}
        <div className="text-center mt-3 text-white z-10 space-y-0.5">
          <h3 className="text-lg font-bold font-display tracking-tight">Star Stephanie</h3>
          <p className="text-[11px] text-white/80 font-semibold tracking-wider uppercase">Level 4 Coder</p>
        </div>
      </div>

      {/* Stats Cards Layout Grid */}
      <div className="flex-1 px-5 py-6 overflow-y-auto custom-scrollbar">
        <h4 className="text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-3 px-1">
          Performance Statistics
        </h4>

        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
              whileHover={{ y: -3 }}
              className={`rounded-2xl border p-2.5 flex flex-col items-center justify-between text-center aspect-square shadow-sm ${stat.bg}`}
            >
              <div className="p-1.5 bg-white rounded-full shadow-sm">
                {stat.icon}
              </div>
              <div className="space-y-0.5">
                <span className="block text-slate-800 font-bold text-base leading-none font-display">
                  {stat.value}
                </span>
                <span className="block text-slate-400 text-[9px] font-semibold leading-tight leading-none">
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Daily streak details and rewards */}
        <div className="mt-5 bg-white border border-slate-100 rounded-3xl p-4 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <h5 className="text-xs font-bold text-slate-800 font-display">Weekly Coding Streak</h5>
            <p className="text-[10px] text-slate-400 font-medium">Keep coding daily to double your XP!</p>
          </div>
          <div className="flex gap-1.5">
            {['M', 'T', 'W', 'T', 'F'].map((day, idx) => (
              <div 
                key={idx} 
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold font-display ${
                  idx <= 2 
                    ? 'bg-brand-blue text-white shadow-sm' 
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {day}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation Menu */}
      <div className="bg-white border-t border-slate-100 h-16 flex justify-around items-center px-4 relative">
        <button 
          onClick={() => onNavigate('dashboard')}
          className="flex flex-col items-center gap-0.5 text-slate-400 hover:text-brand-blue transition-colors cursor-pointer"
        >
          <Home size={20} />
          <span className="text-[10px] font-bold font-display">Home</span>
        </button>

        <button 
          onClick={() => onNavigate('progress')}
          className="flex flex-col items-center gap-0.5 text-slate-400 hover:text-brand-blue transition-colors cursor-pointer"
        >
          <Compass size={20} />
          <span className="text-[10px] font-bold font-display">Progress</span>
        </button>

        <button 
          onClick={() => onNavigate('profile')}
          className="flex flex-col items-center gap-0.5 text-brand-blue cursor-pointer"
        >
          <User size={20} className="fill-brand-blue/15" />
          <span className="text-[10px] font-bold font-display">Profile</span>
        </button>
      </div>

    </div>
  );
}
