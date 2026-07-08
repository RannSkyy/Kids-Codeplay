import React from 'react';
import { motion } from 'motion/react';
import { Play, Star, Trophy, Compass, Award, ShieldCheck, Cpu } from 'lucide-react';

export default function Features() {
  const items = [
    {
      id: 1,
      title: "Playful Sequencing Blocks",
      description: "Kids combine colorful blocks like 'Move Forward', 'Turn Right', and 'Repeat' to program their character, developing foundational logic without syntax errors.",
      color: "bg-brand-blue-light border-brand-blue/20 text-brand-blue-dark",
      icon: <Cpu className="text-brand-blue" size={24} />,
      badge: "Move Forward",
      badgeColor: "bg-brand-pink text-white"
    },
    {
      id: 2,
      title: "Star Progress Tracking",
      description: "Every quest completed rewards stars that fuel motivation. Kids track how many stars are needed to unlock the next level, keeping progress visual and clear.",
      color: "bg-brand-purple border-purple-200 text-purple-900",
      icon: <Star className="text-amber-500 fill-amber-400" size={24} />,
      badge: "+5 Stars Reward",
      badgeColor: "bg-amber-400 text-slate-800"
    },
    {
      id: 3,
      title: "Adventure Level Map",
      description: "A winding stage map takes kids on a creative journey. Complete stages to unlock locks, find treasure chests, and face increasingly advanced block challenges.",
      color: "bg-pink-50 border-pink-100 text-pink-950",
      icon: <Compass className="text-pink-500" size={24} />,
      badge: "Level 3 Unlocked",
      badgeColor: "bg-pink-500 text-white"
    },
    {
      id: 4,
      title: "Badge Reward Cabinet",
      description: "Magical mystery gift boxes pop with confetti when badges are earned. Celebrates achievements and encourages students to explore alternative, cleaner coding solutions.",
      color: "bg-indigo-50 border-indigo-100 text-indigo-950",
      icon: <Award className="text-indigo-500" size={24} />,
      badge: "Grand Master Badge",
      badgeColor: "bg-indigo-500 text-white"
    }
  ];

  return (
    <section id="features" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Text */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl text-slate-800 font-bold tracking-tight">
            Designed for curious little minds
          </h2>
          <p className="text-slate-500 font-medium text-sm sm:text-base leading-relaxed">
            We break down complex abstract computer science guidelines into beautiful, tactile, physical block commands that feel like playing a board puzzle.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className={`rounded-3xl border-2 p-6 md:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden shadow-sm transition-all ${item.color}`}
            >
              <div className="space-y-4">
                {/* Icon wrapper */}
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                  {item.icon}
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold tracking-tight">
                  {item.title}
                </h3>
                
                <p className="text-slate-500 font-medium text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Floating interactive Pill label decoration matching reference style */}
              <div className="pt-2">
                <span className={`inline-block text-[10px] font-bold font-display uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-sm ${item.badgeColor}`}>
                  {item.badge}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Safety trust badge section at the bottom of features */}
        <div className="mt-16 bg-slate-50 border border-slate-100 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl mx-auto shadow-inner">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-500 shrink-0">
              <ShieldCheck size={26} className="fill-emerald-50" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-800 font-display">100% Safe Parent Portal</h4>
              <p className="text-xs text-slate-400 font-medium leading-relaxed max-w-md">
                We are completely COPPA-compliant. There are no chat rooms, no social logins, and absolutely no hidden tracking. Just pure, clean coding joy.
              </p>
            </div>
          </div>
          
          <button 
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-slate-800 hover:bg-slate-900 text-white font-display font-semibold text-xs px-5 py-3 rounded-xl transition-colors cursor-pointer shrink-0"
          >
            Request Access
          </button>
        </div>

      </div>
    </section>
  );
}
