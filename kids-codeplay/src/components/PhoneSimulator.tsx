import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wifi, BatteryMedium, Signal } from 'lucide-react';
import { SimulatorScreen } from '../types';

// Import all sub-screens
import WelcomeScreen from './simulator/WelcomeScreen';
import DashboardScreen from './simulator/DashboardScreen';
import GameScreen from './simulator/GameScreen';
import ProgressMapScreen from './simulator/ProgressMapScreen';
import ProfileScreen from './simulator/ProfileScreen';
import SuccessScreen from './simulator/SuccessScreen';

export default function PhoneSimulator() {
  const [currentScreen, setCurrentScreen] = useState<SimulatorScreen>('welcome');
  const [starsCount, setStarsCount] = useState<number>(10);

  // Navigates between screens with optional callback
  const handleNavigation = (screen: SimulatorScreen) => {
    setCurrentScreen(screen);
  };

  // Triggers when level completed successfully
  const handleGameWin = (bonusStars: number) => {
    setStarsCount(prev => prev + bonusStars);
    setCurrentScreen('success');
  };

  // Helper to render active screen inside phone iframe frame
  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onStart={() => handleNavigation('dashboard')} />;
      case 'dashboard':
        return (
          <DashboardScreen 
            onNavigate={handleNavigation} 
            starsCount={starsCount} 
          />
        );
      case 'game':
        return (
          <GameScreen 
            onBack={() => handleNavigation('dashboard')} 
            onWin={handleGameWin} 
          />
        );
      case 'progress':
        return (
          <ProgressMapScreen 
            onBack={() => handleNavigation('dashboard')} 
            onNavigate={handleNavigation} 
            starsCount={starsCount} 
          />
        );
      case 'profile':
        return (
          <ProfileScreen 
            onBack={() => handleNavigation('dashboard')} 
            onNavigate={handleNavigation} 
          />
        );
      case 'success':
        return (
          <SuccessScreen 
            onBackToHome={() => handleNavigation('dashboard')} 
            onGoToProfile={() => handleNavigation('profile')} 
          />
        );
      default:
        return <WelcomeScreen onStart={() => handleNavigation('dashboard')} />;
    }
  };

  return (
    <div className="relative mx-auto flex justify-center items-center py-6">
      {/* Decorative Outer Glow Ring */}
      <div className="absolute -inset-4 bg-brand-blue/10 rounded-[3.5rem] blur-xl pointer-events-none" />

      {/* Outer Smartphone Frame */}
      <div className="relative w-[340px] h-[680px] bg-slate-900 rounded-[3rem] p-3 shadow-2xl border-4 border-slate-800 flex flex-col overflow-hidden">
        
        {/* Physical Ear Speaker and Camera (Island/Notch) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-slate-900 rounded-b-2xl z-30 flex items-center justify-center gap-1.5 px-3">
          <div className="w-1.5 h-1.5 bg-slate-800 rounded-full" />
          <div className="w-12 h-1 bg-slate-800 rounded-full" />
          <div className="w-2 h-2 bg-indigo-950/40 rounded-full border border-slate-800/60" />
        </div>

        {/* Smartphone Status Bar (Matching the exact 9:41 style of reference image) */}
        <div className="h-6 bg-transparent px-6 flex justify-between items-center text-slate-800 text-[10px] font-bold font-sans z-30 absolute top-3 left-0 right-0 pointer-events-none select-none">
          {/* Left Time */}
          <span className={`transition-colors duration-300 ${currentScreen === 'progress' || currentScreen === 'success' ? 'text-white' : 'text-slate-800'}`}>
            9:41
          </span>
          
          {/* Right Signal/Battery */}
          <div className={`flex items-center gap-1.5 transition-colors duration-300 ${currentScreen === 'progress' || currentScreen === 'success' ? 'text-white' : 'text-slate-600'}`}>
            <Signal size={10} className="stroke-[2.5]" />
            <Wifi size={10} className="stroke-[2.5]" />
            <BatteryMedium size={12} className="stroke-[2.5]" />
          </div>
        </div>

        {/* Phone Content Screen Canvas (Faux screen glass) */}
        <div className="flex-1 rounded-[2.25rem] overflow-hidden bg-white relative z-10 flex flex-col pt-3 shadow-inner">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="w-full h-full"
            >
              {renderActiveScreen()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Physical Home Indicator bar bottom */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-800/40 rounded-full z-30 pointer-events-none" />
      </div>

      {/* Decorative Interactive Quick Tips next to simulator */}
      <div className="hidden lg:block absolute -right-48 top-1/4 w-40 space-y-3.5 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1">
          <span className="text-sm">💡</span> Interactive Tip
        </h4>
        <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
          Tap <strong>Play Game</strong> inside the simulator to play a live, fully functional programming puzzle game!
        </p>
        <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
          Navigate using the bottom home, map, and profile tabs.
        </p>
      </div>
    </div>
  );
}
