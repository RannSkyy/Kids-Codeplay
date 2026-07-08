import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Target, Heart, Puzzle, BookOpen, Layers, Award, Shield, Sparkles, TrendingUp } from 'lucide-react';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';

export default function ParentsDashboard() {
  const [activeTab, setActiveTab] = useState<'skills' | 'activity'>('skills');

  // Metrics based on Star Stephanie's Profile (Screen 5)
  const profileStats = [
    { label: 'First Try Success', value: '20 times', icon: <Target className="text-red-500" size={18} />, desc: 'Solves levels without code errors' },
    { label: 'Helps Extended', value: '9 kids', icon: <Heart className="text-pink-500" size={18} />, desc: 'Shared code answers in class sandbox' },
    { label: 'Hints Requested', value: '3 times', icon: <Puzzle className="text-amber-500" size={18} />, desc: 'Shows great persistence before looking' },
    { label: 'Stages Conquered', value: '3 levels', icon: <Layers className="text-emerald-500" size={18} />, desc: 'Successfully solved progressive tracks' },
  ];

  // Cognitive skills metrics for RadarChart
  const skillData = [
    { subject: 'Logic Planning', A: 90, fullMark: 100 },
    { subject: 'Debugging/Fixing', A: 75, fullMark: 100 },
    { subject: 'Loop Formulation', A: 85, fullMark: 100 },
    { subject: 'Spatial Navigation', A: 95, fullMark: 100 },
    { subject: 'Task Persistence', A: 80, fullMark: 100 },
    { subject: 'Algorithmic Thinking', A: 88, fullMark: 100 },
  ];

  // Weekly study time data for BarChart
  const weeklyActivity = [
    { day: 'Mon', minutes: 15 },
    { day: 'Tue', minutes: 25 },
    { day: 'Wed', minutes: 10 },
    { day: 'Thu', minutes: 30 },
    { day: 'Fri', minutes: 20 },
    { day: 'Sat', minutes: 45 },
    { day: 'Sun', minutes: 35 },
  ];

  return (
    <section id="parents" className="py-20 md:py-28 bg-slate-50 relative border-y border-slate-100">
      
      {/* Background shape */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#6d28d9_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Layout Row Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Content */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 border border-emerald-200/50 px-3.5 py-1.5 rounded-full text-xs font-bold font-display uppercase tracking-wider mx-auto lg:mx-0 shadow-sm">
              <Shield size={14} className="fill-emerald-100" />
              Parents & Teachers Dashboard
            </div>
            
            <h2 className="text-3xl sm:text-4xl text-slate-800 font-bold tracking-tight">
              Real-time progress, zero guess work
            </h2>
            
            <p className="text-slate-500 font-medium text-sm sm:text-base leading-relaxed">
              Kids-CodePlay comes with an encrypted parent gateway. Monitor your child's cognitive breakthroughs, watch their analytical thinking progress, and receive detailed weekly milestone reports.
            </p>

            {/* Quick value props list */}
            <ul className="space-y-3.5 text-slate-600 font-medium text-xs sm:text-sm text-left max-w-md mx-auto lg:mx-0">
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[10px] font-bold">✓</span>
                Detailed cognitive skills evaluation (e.g., Logic, Debugging)
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[10px] font-bold">✓</span>
                Study session duration tracking & weekly streaks
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[10px] font-bold">✓</span>
                Shareable digital certificates of stage completion
              </li>
            </ul>
          </div>

          {/* Right Column Interactive Report Card Mockup */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white border border-slate-200/60 rounded-3xl p-5 sm:p-6 shadow-xl"
            >
              {/* Report Card Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-100 pb-4 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
                    {/* Faux Child Stephanie Profile Avatar */}
                    <svg viewBox="0 0 100 100" className="w-full h-full bg-indigo-50">
                      <circle cx="50" cy="50" r="40" fill="#FDBA74" />
                      <path d="M50 18 C38 18 30 26 30 38 C30 42 32 46 32 46 C32 46 26 50 26 56 C26 62 30 64 30 64 L70 64 C70 64 74 62 74 56 C74 50 68 46 68 46 C68 46 70 42 70 38 C70 26 62 18 50 18 Z" fill="#6D28D9" />
                      <circle cx="50" cy="46" r="18" fill="#FDBA74" />
                      <circle cx="44" cy="45" r="2.5" fill="#1F2937" />
                      <circle cx="56" cy="45" r="2.5" fill="#1F2937" />
                      <circle cx="44" cy="45" r="6" fill="none" stroke="#EF4444" strokeWidth="2" />
                      <circle cx="56" cy="45" r="6" fill="none" stroke="#EF4444" strokeWidth="2" />
                      <path d="M46 54 Q50 58 54 54" stroke="#1F2937" strokeWidth="2" fill="none" />
                      <path d="M28 85 C28 72 38 68 50 68 C62 68 72 72 72 85 Z" fill="#3B82F6" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-bold font-display text-slate-800 leading-none">Star Stephanie's Report</h3>
                    <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">Primary 3 Student</p>
                  </div>
                </div>

                {/* Dashboard Tab Buttons */}
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button
                    onClick={() => setActiveTab('skills')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-display font-bold transition-all cursor-pointer ${
                      activeTab === 'skills' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    Skills Breakdown
                  </button>
                  <button
                    onClick={() => setActiveTab('activity')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-display font-bold transition-all cursor-pointer ${
                      activeTab === 'activity' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    Weekly Minutes
                  </button>
                </div>
              </div>

              {/* Chart container */}
              <div className="h-[240px] w-full flex items-center justify-center py-4">
                {activeTab === 'skills' ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                      <PolarGrid stroke="#cbd5e1" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 10, fontWeight: '600' }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8' }} />
                      <Radar name="Stephanie" dataKey="A" stroke="#4ba3f5" fill="#4ba3f5" fillOpacity={0.25} />
                    </RadarChart>
                  </ResponsiveContainer>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyActivity}>
                      <XAxis dataKey="day" stroke="#94a3b8" tickLine={false} tick={{ fontSize: 10, fontWeight: '600' }} />
                      <YAxis stroke="#94a3b8" width={25} tickLine={false} tick={{ fontSize: 10 }} />
                      <Tooltip 
                        contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: 'white', fontFamily: 'Fredoka' }}
                        cursor={{ fill: 'rgba(75, 163, 245, 0.05)' }} 
                      />
                      <Bar dataKey="minutes" fill="#ff5ea5" radius={[4, 4, 0, 0]} maxBarSize={30} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>

              {/* Cognitive Statistics matching Stephanie's profile values */}
              <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
                {profileStats.map((stat, idx) => (
                  <div key={idx} className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 shadow-sm">
                      {stat.icon}
                    </div>
                    <div>
                      <span className="block text-[11px] text-slate-400 font-semibold leading-none">{stat.label}</span>
                      <span className="block text-xs font-bold text-slate-800 font-display mt-0.5 leading-none">{stat.value}</span>
                    </div>
                  </div>
                ))}
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
