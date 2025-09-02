
import React from 'react';
import IconCheck from './icons/IconCheck';

const SkillBar: React.FC<{ skill: string; level: number; color: string }> = ({ skill, level, color }) => (
    <div>
        <div className="flex justify-between mb-1">
            <span className="text-sm font-medium text-slate-300">{skill}</span>
            <span className={`text-sm font-medium ${color}`}>{level}/10</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2.5">
            <div className={`${color} h-2.5 rounded-full`} style={{ width: `${level * 10}%` }}></div>
        </div>
    </div>
);

const ForBuildersSection: React.FC = () => {
  return (
    <section id="for-builders" className="py-20 sm:py-28 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="pr-0 md:pr-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Let Your <span className="text-cyan-400">Work</span> Speak for You.</h2>
            <p className="mt-4 text-lg text-slate-400">Your Sui Vita is more than a resume—it's a living portfolio. Showcase your verified skills, on-chain contributions, and AI-validated soft skills in a beautifully dynamic NFT profile.</p>
            <ul className="mt-8 space-y-3 text-slate-300">
                <li className="flex items-center"><IconCheck className="w-6 h-6 text-cyan-400 mr-3" /> Auto-updating with new achievements.</li>
                <li className="flex items-center"><IconCheck className="w-6 h-6 text-cyan-400 mr-3" /> Prove your skills, don't just list them.</li>
                <li className="flex items-center"><IconCheck className="w-6 h-6 text-cyan-400 mr-3" /> Own your professional data forever.</li>
            </ul>
            <a href="#cta" className="mt-8 inline-block bg-cyan-500 text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-cyan-600 transition-transform hover:scale-105 transform shadow-lg shadow-cyan-500/20">
              Claim Your Profile
            </a>
          </div>

          <div className="relative transform-gpu perspective-1000">
            <div className="relative w-full max-w-md mx-auto p-6 bg-slate-800/50 rounded-2xl border border-slate-700 shadow-2xl shadow-cyan-500/10 transition-transform duration-500 hover:rotate-y-3 hover:scale-105 rotate-y-[-3deg] ">
                <div className="flex items-center space-x-4">
                    <img className="w-20 h-20 rounded-full border-2 border-cyan-400" src="https://picsum.photos/seed/builder/200" alt="Builder Profile" />
                    <div>
                        <h3 className="text-2xl font-bold text-white">Alex 'Forge' Ryder</h3>
                        <p className="text-cyan-400">Sui Vita Genesis #001</p>
                    </div>
                </div>
                <div className="mt-6 space-y-4">
                    <SkillBar skill="Move Development" level={9} color="bg-cyan-500" />
                    <SkillBar skill="Smart Contract Security" level={8} color="bg-cyan-500" />
                    <SkillBar skill="Communication" level={9} color="bg-purple-500" />
                </div>
                <div className="mt-6 pt-4 border-t border-slate-700">
                    <h4 className="font-semibold text-white mb-2">Verified Credentials</h4>
                    <div className="flex flex-wrap gap-2">
                        <span className="bg-slate-700 text-slate-300 text-xs font-medium px-2.5 py-1 rounded-full">Sui Contributor</span>
                        <span className="bg-slate-700 text-slate-300 text-xs font-medium px-2.5 py-1 rounded-full">DeFi Bounty Hunter</span>
                        <span className="bg-slate-700 text-slate-300 text-xs font-medium px-2.5 py-1 rounded-full">Top 1% Code Reviewer</span>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForBuildersSection;
