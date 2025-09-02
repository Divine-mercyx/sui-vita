
import React from 'react';
import { ViewMode } from '../types';

interface HeaderProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

const Header: React.FC<HeaderProps> = ({ viewMode, setViewMode }) => {
  const isBuilder = viewMode === ViewMode.Builder;

  return (
    <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <a href="#" className="text-2xl font-bold text-white">
              Sui Vita
            </a>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#how-it-works" className="text-slate-300 hover:text-cyan-400 transition-colors">How It Works</a>
            <a href="#for-builders" className="text-slate-300 hover:text-cyan-400 transition-colors">For Builders</a>
            <a href="#for-recruiters" className="text-slate-300 hover:text-cyan-400 transition-colors">For Recruiters</a>
            <a href="#faq" className="text-slate-300 hover:text-cyan-400 transition-colors">FAQ</a>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center p-1 bg-slate-800 rounded-full">
              <button
                onClick={() => setViewMode(ViewMode.Builder)}
                className={`px-3 py-1 text-sm rounded-full transition-colors ${isBuilder ? 'bg-cyan-500 text-white' : 'text-slate-400'}`}
              >
                Builder
              </button>
              <button
                onClick={() => setViewMode(ViewMode.Recruiter)}
                className={`px-3 py-1 text-sm rounded-full transition-colors ${!isBuilder ? 'bg-purple-500 text-white' : 'text-slate-400'}`}
              >
                Recruiter
              </button>
            </div>
            {/* <!-- Sui Wallet Connect Button would go here --> */}
            <a href="#cta" className="hidden sm:inline-block bg-slate-800 text-white px-4 py-2 rounded-md text-sm font-semibold hover:bg-slate-700 transition-colors">
              Connect Wallet
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
