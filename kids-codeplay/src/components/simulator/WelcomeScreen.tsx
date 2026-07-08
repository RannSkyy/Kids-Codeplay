import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Code2, Cpu, Lightbulb, Compass, Award } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col h-full bg-white relative overflow-hidden select-none">
      {/* Top Wave Header */}
      <div className="h-2/5 bg-brand-blue relative flex items-center justify-center overflow-hidden rounded-b-[2.5rem] shadow-md shadow-brand-blue/20">
        {/* Animated background stars/floating items */}
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-10 left-10 animate-bounce duration-1000"><Code2 size={24} className="text-white" /></div>
          <div className="absolute top-6 right-16 animate-pulse"><Lightbulb size={20} className="text-white" /></div>
          <div className="absolute bottom-10 left-20 animate-spin duration-5000"><Cpu size={22} className="text-white" /></div>
          <div className="absolute bottom-14 right-10 animate-bounce"><Compass size={24} className="text-white" /></div>
        </div>

        {/* Playful Vector SVG Kids on a Bench Illustration */}
        <svg viewBox="0 0 400 300" className="w-4/5 h-4/5 z-10" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Bench */}
          <rect x="70" y="220" width="260" height="15" rx="5" fill="#C28D58" />
          <rect x="100" y="235" width="20" height="50" fill="#9C6B3A" />
          <rect x="280" y="235" width="20" height="50" fill="#9C6B3A" />
          <ellipse cx="200" cy="240" rx="110" ry="10" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="5 5" />
          <ellipse cx="200" cy="255" rx="130" ry="12" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="8 6" />

          {/* Left Boy */}
          <g id="boy">
            {/* Legs */}
            <rect x="120" y="210" width="12" height="40" rx="4" fill="#3B82F6" />
            <rect x="140" y="210" width="12" height="42" rx="4" fill="#3B82F6" />
            <circle cx="126" cy="255" r="9" fill="#EF4444" /> {/* Shoe */}
            <circle cx="146" cy="257" r="9" fill="#EF4444" /> {/* Shoe */}
            {/* Body/Shirt */}
            <path d="M110 160 C110 150, 160 150, 160 160 L160 215 L110 215 Z" fill="#F97316" />
            {/* Arms */}
            <path d="M110 165 Q95 180 120 185" stroke="#FDBA74" strokeWidth="8" strokeLinecap="round" />
            <path d="M150 165 Q165 180 145 190" stroke="#FDBA74" strokeWidth="8" strokeLinecap="round" />
            {/* Head & Hair */}
            <circle cx="135" cy="125" r="22" fill="#FDBA74" />
            {/* Spiky Brown Hair */}
            <path d="M110 115 Q115 90 135 95 Q145 90 155 105 Q165 110 155 125 C150 110 120 110 110 115 Z" fill="#78350F" />
            {/* Goggles */}
            <rect x="120" y="115" width="30" height="10" rx="4" fill="#60A5FA" opacity="0.8" stroke="#1E40AF" strokeWidth="1.5" />
            {/* Face details */}
            <circle cx="130" cy="128" r="1.5" fill="#1E293B" />
            <circle cx="142" cy="128" r="1.5" fill="#1E293B" />
            <path d="M132 136 Q135 140 138 136" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Tablet */}
            <rect x="118" y="178" width="28" height="18" rx="2" fill="#1E293B" transform="rotate(-5, 132, 187)" />
            <rect x="121" y="180" width="22" height="14" rx="1" fill="#10B981" transform="rotate(-5, 132, 187)" />
          </g>

          {/* Right Girl */}
          <g id="girl">
            {/* Legs */}
            <rect x="245" y="210" width="12" height="35" rx="4" fill="#F43F5E" />
            <rect x="265" y="210" width="12" height="35" rx="4" fill="#F43F5E" />
            <circle cx="251" cy="248" r="9" fill="#1E293B" /> {/* Shoe */}
            <circle cx="271" cy="248" r="9" fill="#1E293B" /> {/* Shoe */}
            {/* Dress */}
            <path d="M235 160 C235 150, 285 150, 285 160 L290 215 L230 215 Z" fill="#FBC02D" />
            {/* Arms */}
            <path d="M238 165 Q220 180 240 188" stroke="#FDBA74" strokeWidth="8" strokeLinecap="round" />
            <path d="M282 165 Q295 180 275 188" stroke="#FDBA74" strokeWidth="8" strokeLinecap="round" />
            {/* Head & Hair */}
            <circle cx="260" cy="125" r="22" fill="#FDBA74" />
            {/* Orange Hair with Ponytails */}
            <path d="M238 120 Q240 92 260 95 Q275 92 282 120 C270 110 250 110 238 120 Z" fill="#EA580C" />
            {/* Ponytails */}
            <circle cx="234" cy="110" r="8" fill="#EA580C" />
            <circle cx="286" cy="110" r="8" fill="#EA580C" />
            {/* Face details */}
            <circle cx="253" cy="128" r="1.5" fill="#1E293B" />
            <circle cx="267" cy="128" r="1.5" fill="#1E293B" />
            <path d="M256 136 Q260 140 264 136" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
            {/* Tablet */}
            <rect x="248" y="178" width="28" height="18" rx="2" fill="#1E293B" transform="rotate(8, 262, 187)" />
            <rect x="251" y="180" width="22" height="14" rx="1" fill="#3B82F6" transform="rotate(8, 262, 187)" />
          </g>

          {/* Floating Coding Connections (drawn with dots and lines) */}
          <path d="M135 178 Q160 145 190 160 Q220 175 250 178" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" />
          <path d="M190 160 L190 120" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3 3" />
          
          {/* Tiny Floating Floating Buttons */}
          <g transform="translate(160, 110)">
            <circle cx="10" cy="10" r="12" fill="#3B82F6" />
            <text x="7" y="14" fill="white" fontSize="11" fontWeight="bold">&lt;</text>
          </g>
          <g transform="translate(200, 115)">
            <circle cx="10" cy="10" r="12" fill="#EC4899" />
            <text x="6" y="15" fill="white" fontSize="12" fontWeight="bold">#</text>
          </g>
          <g transform="translate(178, 145)">
            <circle cx="10" cy="10" r="11" fill="#10B981" />
            <text x="5" y="14" fill="white" fontSize="11" fontWeight="bold">{}</text>
          </g>
        </svg>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col justify-between px-8 pt-8 pb-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="space-y-4"
        >
          <h1 className="text-3xl text-slate-800 font-bold tracking-tight">
            Kids-CodePlay
          </h1>
          <p className="text-slate-500 font-medium text-sm leading-relaxed max-w-[260px] mx-auto">
            Let's turn your ideas into code, one fun challenge at a time!
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <button
            id="btn-get-started"
            onClick={onStart}
            className="w-full bg-brand-blue hover:bg-brand-blue-dark text-white font-display font-semibold text-lg py-4 px-6 rounded-full shadow-lg shadow-brand-blue/30 transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2"
          >
            Let's Get Started
            <Sparkles size={20} className="text-brand-yellow fill-brand-yellow animate-pulse" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
