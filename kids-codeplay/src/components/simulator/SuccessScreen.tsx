import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Trophy, Home, User } from 'lucide-react';

interface SuccessScreenProps {
  onBackToHome: () => void;
  onGoToProfile: () => void;
}

export default function SuccessScreen({ onBackToHome, onGoToProfile }: SuccessScreenProps) {
  
  // Custom Confetti rain rendering
  const confettiCount = 30;
  const confettiColors = ['bg-amber-400', 'bg-brand-pink', 'bg-brand-blue', 'bg-green-500', 'bg-purple-500'];

  return (
    <div className="flex flex-col h-full bg-indigo-950/95 relative text-white overflow-hidden select-none items-center justify-between p-6">
      
      {/* Decorative background lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-500/30 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

      {/* Confetti rain elements */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: confettiCount }).map((_, idx) => {
          const size = Math.random() * 8 + 6;
          const left = Math.random() * 100;
          const delay = Math.random() * 3;
          const duration = Math.random() * 3 + 2.5;
          const color = confettiColors[idx % confettiColors.length];

          return (
            <div
              key={idx}
              className={`absolute rounded-sm opacity-80 ${color}`}
              style={{
                width: `${size}px`,
                height: `${size * (Math.random() > 0.5 ? 1.5 : 1)}px`,
                left: `${left}%`,
                top: `-20px`,
                animation: `fall ${duration}s linear infinite`,
                animationDelay: `${delay}s`,
              }}
            />
          );
        })}
      </div>

      <style>{`
        @keyframes fall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(640px) rotate(360deg);
            opacity: 0.2;
          }
        }
      `}</style>

      {/* Top micro spacer/header */}
      <div className="w-full flex justify-between items-center text-white/50 px-2">
        <span className="text-[10px] font-bold font-display uppercase tracking-widest">Victory Unlocked!</span>
        <Sparkles size={16} className="text-amber-400 fill-amber-400 animate-pulse" />
      </div>

      {/* Glowing open magical box illustration matching Screen 6 */}
      <div className="flex-1 flex flex-col items-center justify-center space-y-6">
        <div className="relative">
          {/* Radial light glow behind the box */}
          <div className="absolute inset-0 bg-brand-pink/30 rounded-full blur-xl scale-125 animate-pulse" />
          <div className="absolute inset-0 bg-amber-400/20 rounded-full blur-2xl scale-150 animate-pulse duration-1000" />
          
          {/* Detailed purple glowing box SVG */}
          <svg viewBox="0 0 200 200" className="w-48 h-48 drop-shadow-2xl z-10 relative">
            {/* Rays */}
            <path d="M 100 100 L 20 20 M 100 100 L 180 20 M 100 100 L 20 180 M 100 100 L 180 180 M 100 100 L 100 10 M 100 100 L 100 190 M 100 100 L 10 100 M 100 100 L 190 100" stroke="#fbc02d" strokeWidth="2" strokeDasharray="4 4" strokeOpacity="0.4" />

            {/* Glowing stars floating out */}
            <g transform="translate(60, 40)" className="animate-bounce">
              <polygon points="10,0 13,6 20,7 15,12 16,19 10,15 4,19 5,12 0,7 7,6" fill="#FBC02D" />
            </g>
            <g transform="translate(120, 50)" className="animate-bounce duration-3000">
              <polygon points="8,0 10,4 16,5 12,9 13,15 8,12 3,15 4,9 0,5 6,4" fill="#60A5FA" />
            </g>
            <g transform="translate(92, 20)" className="animate-pulse">
              <polygon points="6,0 8,3 12,4 9,7 10,11 6,9 2,11 3,7 0,4 4,3" fill="#EC4899" />
            </g>

            {/* Open Box Lid */}
            <g transform="translate(45, 45)">
              <polygon points="10,25 55,5 100,25 55,45" fill="#C084FC" stroke="#E9D5FF" strokeWidth="1.5" />
            </g>

            {/* Open Box Bottom Case */}
            <g transform="translate(45, 75)">
              <polygon points="10,0 55,20 100,0 100,45 55,65 10,45" fill="#8B5CF6" />
              <polygon points="10,0 55,20 55,65 10,45" fill="#7C3AED" />
              <polygon points="55,20 100,0 100,45 55,65" fill="#6D28D9" />
              {/* Box lock or seal */}
              <circle cx="55" cy="28" r="6" fill="#F59E0B" />
              <circle cx="55" cy="28" r="3" fill="#D97706" />
              {/* Question mark decor on sides */}
              <text x="24" y="32" fill="#C084FC" fontSize="18" fontWeight="bold" opacity="0.6">?</text>
              <text x="74" y="32" fill="#C084FC" fontSize="18" fontWeight="bold" opacity="0.6">?</text>
            </g>
          </svg>
        </div>

        {/* Text descriptions matching Screen 6 layout */}
        <div className="text-center space-y-2 px-4">
          <motion.h2 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-2xl font-bold font-display tracking-tight text-white"
          >
            Wow!! <br /> You've made it.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-white/70 text-xs font-semibold font-display tracking-wide max-w-[200px] mx-auto leading-relaxed"
          >
            Congratulations <br /> you received a new badge.
          </motion.p>
        </div>
      </div>

      {/* Interactive Controls/CTA */}
      <div className="w-full space-y-2.5 mt-2">
        <button
          onClick={onBackToHome}
          className="w-full bg-brand-pink hover:bg-pink-600 text-white font-display font-semibold text-xs py-3.5 px-4 rounded-2xl shadow-md flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all"
        >
          <Home size={14} className="fill-white/10" />
          Continue Dashboard
        </button>

        <button
          onClick={onGoToProfile}
          className="w-full bg-white/10 hover:bg-white/15 text-white font-display font-semibold text-xs py-3.5 px-4 rounded-2xl border border-white/10 flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all"
        >
          <User size={14} />
          Check Profile Badges
        </button>
      </div>

    </div>
  );
}
