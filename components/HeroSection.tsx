
import React from 'react';
import { ViewMode } from '../types';

interface HeroSectionProps {
    viewMode: ViewMode;
}

const HeroSection: React.FC<HeroSectionProps> = ({ viewMode }) => {
  return (
    <section className="relative py-24 md:py-32 lg:py-48 text-center overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate-700/[0.05] [mask-image:linear-gradient(to_bottom,white_5%,transparent_90%)]"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter leading-tight">
          Your Career, <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">Verified On-Chain.</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-slate-400">
          {viewMode === ViewMode.Builder 
            ? "Build a resume that proves your skills, not just your words. Your Sui Vita is your dynamic, verifiable professional legacy."
            : "Find candidates whose abilities are verified on-chain, before you even talk to them. Hire with unparalleled confidence."}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#for-builders"
            className="w-full sm:w-auto bg-cyan-500 text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-cyan-600 transition-transform hover:scale-105 transform shadow-lg shadow-cyan-500/20"
          >
            Build Your Sui Vita
          </a>
          <a
            href="#for-recruiters"
            className="w-full sm:w-auto bg-slate-800 text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-slate-700 transition-transform hover:scale-105 transform"
          >
            For Recruiters
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
