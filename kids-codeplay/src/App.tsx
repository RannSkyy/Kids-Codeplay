import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ParentsDashboard from './components/ParentsDashboard';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      {/* Landing page Navigation */}
      <Navbar />

      {/* Main Core Landing page segments */}
      <main className="flex-grow">
        {/* Hero Section holds the playable Phone Simulator */}
        <Hero />

        {/* Informative gameplay breakdown */}
        <Features />

        {/* Cognitive skills & Recharts-driven parents hub */}
        <ParentsDashboard />

        {/* Fully validated customer support form */}
        <ContactSection />
      </main>

      {/* Footer credits and social hubs */}
      <Footer />
    </div>
  );
}
