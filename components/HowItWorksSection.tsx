
import React from 'react';
import IconCode from './icons/IconCode';
import IconSparkles from './icons/IconSparkles';
import IconSearch from './icons/IconSearch';

const Step: React.FC<{ icon: React.ReactNode; step: number; title: string; description: string; }> = ({ icon, step, title, description }) => (
    <div className="flex flex-col items-center text-center md:items-start md:text-left">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-slate-800 border border-slate-700 text-cyan-400 mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-white">{`Step ${step}: ${title}`}</h3>
        <p className="mt-2 text-slate-400">{description}</p>
    </div>
);


const HowItWorksSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-slate-900/70">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">A New Standard for Professional Identity</h2>
          <p className="mt-4 text-lg text-slate-400">
            Simple for professionals, powerful for recruiters.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          <Step 
            icon={<IconCode className="w-8 h-8"/>}
            step={1}
            title="Mint Your NFT Profile"
            description="Connect your wallet and set up your base identity. This is the foundation of your on-chain professional legacy."
          />
          <Step 
            icon={<IconSparkles className="w-8 h-8"/>}
            step={2}
            title="Build Verifiable Credentials"
            description="Complete bounties, contribute to DAOs, or pass skills tests. Your Sui Vita updates automatically with proven achievements."
          />
          <Step 
            icon={<IconSearch className="w-8 h-8"/>}
            step={3}
            title="Hire with Confidence"
            description="Recruiters can filter for applicants who have already proven they have the skills required for the job."
          />
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
