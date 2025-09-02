
import React from 'react';
import IconShield from './icons/IconShield';
import IconBrain from './icons/IconBrain';
import IconKey from './icons/IconKey';
import IconLink from './icons/IconLink';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string; }> = ({ icon, title, description }) => (
    <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
        <div className="flex items-center justify-center w-12 h-12 rounded-md bg-slate-800 border border-slate-700 text-cyan-400 mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="mt-2 text-slate-400">{description}</p>
    </div>
);

const WhySuiVitaSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">The Future of Professional Proof</h2>
          <p className="mt-4 text-lg text-slate-400">
            Go beyond claims with a platform built on trust, transparency, and technology.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard 
            icon={<IconShield className="w-6 h-6" />}
            title="Immutable On-Chain Records"
            description="Your achievements, permanently recorded on the Sui blockchain and owned entirely by you. No one can alter or remove them."
          />
          <FeatureCard 
            icon={<IconBrain className="w-6 h-6" />}
            title="AI-Verified Soft Skills"
            description="Our AI analyzes public on-chain contributions to provide objective scores for skills like communication and teamwork."
          />
          <FeatureCard 
            icon={<IconKey className="w-6 h-6" />}
            title="Privacy by Design"
            description="You control who sees your full profile. Share a verifiable link with recruiters, keeping your data private until you decide."
          />
          <FeatureCard 
            icon={<IconLink className="w-6 h-6" />}
            title="Seamless Ecosystem Integration"
            description="Automatically captures contributions from top Sui protocols, DAOs, and platforms, keeping your Vita effortlessly up-to-date."
          />
        </div>
      </div>
    </section>
  );
};

export default WhySuiVitaSection;
