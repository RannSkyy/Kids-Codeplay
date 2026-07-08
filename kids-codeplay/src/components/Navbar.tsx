import React, { useState, useEffect } from 'react';
import { Menu, X, Code2, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Play Demo', href: '#simulator' },
    { name: 'How It Works', href: '#features' },
    { name: 'Parents Corner', href: '#parents' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-md py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Playful Brand Logo */}
        <a 
          href="#hero" 
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="flex items-center gap-2 text-brand-blue-dark"
        >
          <div className="w-10 h-10 bg-brand-blue rounded-2xl flex items-center justify-center text-white shadow-md shadow-brand-blue/30 transform hover:rotate-6 transition-transform">
            <Code2 size={22} className="stroke-[2.5]" />
          </div>
          <div>
            <span className="font-display font-bold text-lg text-slate-800 tracking-tight leading-none block">
              Kids-CodePlay
            </span>
            <span className="text-[10px] font-bold text-brand-pink tracking-wider uppercase font-display block">
              Learn Coding Joyfully
            </span>
          </div>
        </a>

        {/* Desktop Navigation links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-slate-600 hover:text-brand-blue font-display font-semibold text-sm transition-colors relative py-1.5 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-blue transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          
          {/* Quick Start CTA Button */}
          <a
            href="#simulator"
            onClick={(e) => handleLinkClick(e, '#simulator')}
            className="bg-brand-pink hover:bg-pink-600 text-white font-display font-bold text-xs px-5 py-3 rounded-full shadow-lg shadow-brand-pink/20 transition-all duration-200 flex items-center gap-1 cursor-pointer hover:scale-103"
          >
            <Sparkles size={14} className="fill-white/10" />
            Play Free Demo
          </a>
        </div>

        {/* Mobile Hamburger menu toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer navigation */}
      {isOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-md border-t border-slate-100 absolute top-full left-0 right-0 py-6 px-6 shadow-xl space-y-4 flex flex-col">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-slate-600 hover:text-brand-blue font-display font-bold text-base transition-colors py-1.5"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#simulator"
            onClick={(e) => handleLinkClick(e, '#simulator')}
            className="w-full bg-brand-blue hover:bg-brand-blue-dark text-white font-display font-bold text-sm py-3.5 rounded-2xl text-center shadow-lg shadow-brand-blue/20 transition-colors flex items-center justify-center gap-1.5"
          >
            <Sparkles size={16} className="fill-white/15" />
            Play Free Demo
          </a>
        </div>
      )}
    </nav>
  );
}
