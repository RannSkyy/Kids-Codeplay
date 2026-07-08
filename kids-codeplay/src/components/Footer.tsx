import React from 'react';
import { Code2, Github, Twitter, Youtube, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-12 relative overflow-hidden">
      
      {/* Decorative background vectors */}
      <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-blue/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute top-10 left-10 w-32 h-32 bg-brand-pink/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Top Segment */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-slate-800 pb-12">
          
          {/* Logo Brand Segment */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-brand-blue rounded-xl flex items-center justify-center text-white">
                <Code2 size={18} className="stroke-[2.5]" />
              </div>
              <span className="font-display font-bold text-lg tracking-tight">Kids-CodePlay</span>
            </div>
            
            <p className="text-slate-400 text-xs sm:text-sm font-medium leading-relaxed max-w-sm">
              Making computer science fundamentals completely playful, interactive, and beautifully visual for children around the globe.
            </p>

            {/* Social media icons */}
            <div className="flex gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-brand-blue hover:text-white text-slate-400 flex items-center justify-center transition-all">
                <Twitter size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-brand-pink hover:text-white text-slate-400 flex items-center justify-center transition-all">
                <Heart size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-red-500 hover:text-white text-slate-400 flex items-center justify-center transition-all">
                <Youtube size={14} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-400 flex items-center justify-center transition-all">
                <Github size={14} />
              </a>
            </div>
          </div>

          {/* Navigation link sets */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold font-display uppercase tracking-widest text-slate-400">Map Navigations</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-semibold">
              <li>
                <a href="#hero" onClick={(e) => handleLinkClick(e, '#hero')} className="text-slate-400 hover:text-brand-blue transition-colors">
                  Top Welcome Section
                </a>
              </li>
              <li>
                <a href="#simulator" onClick={(e) => handleLinkClick(e, '#simulator')} className="text-slate-400 hover:text-brand-blue transition-colors">
                  Play Sandbox Simulator
                </a>
              </li>
              <li>
                <a href="#features" onClick={(e) => handleLinkClick(e, '#features')} className="text-slate-400 hover:text-brand-blue transition-colors">
                  How Blocks Work
                </a>
              </li>
              <li>
                <a href="#parents" onClick={(e) => handleLinkClick(e, '#parents')} className="text-slate-400 hover:text-brand-blue transition-colors">
                  Milestones Report
                </a>
              </li>
            </ul>
          </div>

          {/* Helpful info block */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold font-display uppercase tracking-widest text-slate-400">Our Mission</h4>
            <p className="text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
              We believe computational thinking is a super power. By transforming dry syntax algorithms into a tactile game, we enable young children to master logic and loop patterns before writing their very first lines of Python or JavaScript.
            </p>
          </div>

        </div>

        {/* Bottom Segment */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-slate-500 text-xs gap-4 font-medium">
          <p>© {currentYear} Kids-CodePlay Inc. All educational rights reserved.</p>
          
          <div className="flex items-center gap-1">
            Made with <Heart size={10} className="text-brand-pink fill-brand-pink" /> & <Sparkles size={10} className="text-brand-yellow fill-brand-yellow" /> in Singapore
          </div>
        </div>

      </div>
    </footer>
  );
}
