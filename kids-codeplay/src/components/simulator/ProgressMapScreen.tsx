import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Lock, Star, Trophy, MapPin, Compass, Home, User, Gift } from 'lucide-react';

interface ProgressMapScreenProps {
  onBack: () => void;
  onNavigate: (screen: 'welcome' | 'dashboard' | 'game' | 'progress' | 'profile' | 'success') => void;
  starsCount: number;
}

interface MapNode {
  id: number;
  title: string;
  type: 'completed' | 'active' | 'locked' | 'chest';
  x: string; // Tailwind left %
  y: string; // Tailwind top %
  stars?: number;
}

export default function ProgressMapScreen({ onBack, onNavigate, starsCount }: ProgressMapScreenProps) {
  
  const nodes: MapNode[] = [
    { id: 1, title: 'Welcome Coding', type: 'completed', x: 'left-[20%]', y: 'top-[80%]', stars: 3 },
    { id: 2, title: 'Code Blocks Intro', type: 'completed', x: 'left-[60%]', y: 'top-[68%]', stars: 3 },
    { id: 3, title: 'The Lost Number', type: 'active', x: 'left-[35%]', y: 'top-[52%]' },
    { id: 4, title: 'Loop Repeater', type: 'locked', x: 'left-[70%]', y: 'top-[38%]' },
    { id: 5, title: 'Conditionals Gate', type: 'locked', x: 'left-[30%]', y: 'top-[24%]' },
    { id: 6, title: 'Super Kid Badge', type: 'chest', x: 'left-[50%]', y: 'top-[8%]' },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-900 relative text-white overflow-hidden select-none">
      
      {/* Background illustration for the Progress Map (dark space/adventure theme) */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />
      
      {/* Wave-shaped planet lines or path in background */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" fill="none">
        <path d="M 100 700 Q 250 550 100 400 T 250 100" stroke="white" strokeWidth="6" strokeLinecap="round" strokeDasharray="10 10" />
      </svg>

      {/* Map Header block matching Screen 4 */}
      <div className="p-4 bg-slate-800/80 backdrop-blur-md border-b border-slate-700/50 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button 
              onClick={onBack}
              className="p-1.5 hover:bg-slate-700 rounded-full text-white transition-colors cursor-pointer"
            >
              <ArrowLeft size={18} />
            </button>
            <div>
              <h3 className="text-sm font-bold font-display text-white">You're doing Great</h3>
              <p className="text-[10px] text-slate-400 font-medium">Keep coding to unlock new powers</p>
            </div>
          </div>

          {/* Stars tally and progress label */}
          <div className="flex items-center gap-1.5 bg-brand-blue/20 border border-brand-blue/30 px-2.5 py-1 rounded-full">
            <span className="text-xs font-bold text-brand-blue">{starsCount}</span>
            <Star size={13} className="text-brand-yellow fill-brand-yellow" />
          </div>
        </div>

        {/* Level Map Progress Bar */}
        <div className="mt-3.5 space-y-1">
          <div className="flex justify-between text-[10px] font-semibold text-slate-400 px-1">
            <span>Overall Map Progress</span>
            <span>40% Completed</span>
          </div>
          <div className="w-full h-2.5 bg-slate-700 rounded-full overflow-hidden p-[2px]">
            <div className="h-full bg-brand-pink rounded-full w-[40%] shadow-lg shadow-brand-pink/40 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Main Map Path Scrollable Stage */}
      <div className="flex-1 relative overflow-y-auto p-6 custom-scrollbar">
        
        {/* Draw the connecting path lines */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <svg className="w-full h-full" fill="none">
            {/* Draw a gorgeous custom bezier curve connecting coordinates roughly corresponding to nodes x/y */}
            <path 
              d="M 90 480 Q 240 400 140 310 T 240 180 T 130 90" 
              stroke="#4ba3f5" 
              strokeWidth="4" 
              strokeLinecap="round" 
              strokeDasharray="8 6" 
              className="animate-dash" 
            />
          </svg>
        </div>

        {/* Render Map Nodes */}
        {nodes.map((node) => {
          const isActive = node.type === 'active';
          const isCompleted = node.type === 'completed';
          const isLocked = node.type === 'locked';
          const isChest = node.type === 'chest';

          return (
            <div 
              key={node.id}
              className={`absolute ${node.x} ${node.y} -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-1 group`}
            >
              {/* Badge/Icon Wrapper */}
              <motion.button
                whileHover={{ scale: isLocked ? 1 : 1.15 }}
                whileTap={{ scale: isLocked ? 1 : 0.95 }}
                onClick={() => {
                  if (isActive) onNavigate('game');
                  else if (isCompleted) onNavigate('game');
                }}
                className={`w-12 h-12 rounded-full flex items-center justify-center border-3 shadow-lg relative cursor-pointer ${
                  isCompleted 
                    ? 'bg-brand-blue border-white text-white shadow-brand-blue/30' 
                    : isActive 
                    ? 'bg-amber-400 border-white text-slate-900 shadow-amber-400/40 ring-4 ring-amber-400/20' 
                    : isChest
                    ? 'bg-pink-500 border-white text-white shadow-pink-500/30'
                    : 'bg-slate-800 border-slate-700 text-slate-500'
                }`}
              >
                {/* Floating Active level Indicator */}
                {isActive && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-pink opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-brand-pink"></span>
                  </span>
                )}

                {/* Node Icons */}
                {isCompleted && (
                  <div className="flex flex-col items-center">
                    <Trophy size={18} className="fill-white/10" />
                    <span className="text-[8px] font-bold mt-0.5">⭐ 3</span>
                  </div>
                )}
                {isActive && <MapPin size={20} className="fill-slate-900/10 animate-bounce" />}
                {isLocked && <Lock size={16} />}
                {isChest && <Gift size={20} className="animate-pulse" />}
              </motion.button>

              {/* Title label */}
              <div className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold font-display shadow-sm ${
                isCompleted 
                  ? 'bg-brand-blue/30 text-brand-blue border border-brand-blue/40' 
                  : isActive 
                  ? 'bg-amber-400 text-slate-900 ring-1 ring-amber-300' 
                  : 'bg-slate-800/80 text-slate-400 border border-slate-700/30'
              }`}>
                {node.title}
              </div>
            </div>
          );
        })}

      </div>

      {/* Bottom Navigation Menu */}
      <div className="bg-slate-800 border-t border-slate-700 h-16 flex justify-around items-center px-4 relative z-10">
        <button 
          onClick={() => onNavigate('dashboard')}
          className="flex flex-col items-center gap-0.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <Home size={20} />
          <span className="text-[10px] font-bold font-display">Home</span>
        </button>

        <button 
          onClick={() => onNavigate('progress')}
          className="flex flex-col items-center gap-0.5 text-brand-blue cursor-pointer"
        >
          <Compass size={20} className="fill-brand-blue/15" />
          <span className="text-[10px] font-bold font-display">Progress</span>
        </button>

        <button 
          onClick={() => onNavigate('profile')}
          className="flex flex-col items-center gap-0.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <User size={20} />
          <span className="text-[10px] font-bold font-display">Profile</span>
        </button>
      </div>

    </div>
  );
}
