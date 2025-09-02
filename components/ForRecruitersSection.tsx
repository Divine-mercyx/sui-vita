
import React from 'react';
import IconCheck from './icons/IconCheck';

const ApplicantRow: React.FC<{ name: string; score: number; topSkill: string; avatar: string; highlight?: boolean }> = ({ name, score, topSkill, avatar, highlight }) => (
    <div className={`flex items-center justify-between p-3 rounded-lg ${highlight ? 'bg-purple-500/20' : 'bg-slate-700/50'}`}>
        <div className="flex items-center space-x-3">
            <img className="w-8 h-8 rounded-full" src={avatar} alt={name} />
            <div>
                <p className={`font-semibold ${highlight ? 'text-white' : 'text-slate-300'}`}>{name}</p>
                <p className="text-xs text-slate-400">{topSkill}</p>
            </div>
        </div>
        <div className="text-right">
            <p className={`font-bold ${highlight ? 'text-purple-400' : 'text-slate-300'}`}>{score}</p>
            <p className="text-xs text-slate-400">Match Score</p>
        </div>
    </div>
);

const ForRecruitersSection: React.FC = () => {
  return (
    <section id="for-recruiters" className="py-20 sm:py-28 bg-slate-900/70 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative transform-gpu perspective-1000 order-2 md:order-1">
                <div className="relative w-full max-w-lg mx-auto p-4 bg-slate-800 rounded-2xl border border-slate-700 shadow-2xl shadow-purple-500/10 transition-transform duration-500 hover:rotate-y-[-3deg] hover:scale-105 rotate-y-[3deg]">
                    <div className="p-4 border-b border-slate-700">
                        <h3 className="font-bold text-white">Applicants: Senior Move Developer</h3>
                        <p className="text-sm text-slate-400">Filtering by <span className="text-purple-400 font-semibold">Verifiable Requirements</span></p>
                    </div>
                    <div className="p-4 space-y-2">
                        <ApplicantRow name="Alex Ryder" score={98} topSkill="Move Expert" avatar="https://picsum.photos/seed/builder/200" highlight />
                        <ApplicantRow name="Jia Li" score={92} topSkill="Security Audits" avatar="https://picsum.photos/seed/recruiter1/200" />
                        <ApplicantRow name="Kenji Tanaka" score={89} topSkill="DeFi Protocols" avatar="https://picsum.photos/seed/recruiter2/200" />
                        <ApplicantRow name="Maria Garcia" score={85} topSkill="Frontend Integration" avatar="https://picsum.photos/seed/recruiter3/200" />
                    </div>
                </div>
            </div>
          <div className="pr-0 md:pl-8 order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Tired of Sifting Through <span className="text-purple-400">Resumes?</span></h2>
            <p className="mt-4 text-lg text-slate-400">Stop guessing. With Sui Vita, you can post jobs with "Verifiable Requirements." Our platform automatically filters and ranks candidates based on their proven, on-chain skills and contributions.</p>
            <ul className="mt-8 space-y-3 text-slate-300">
                <li className="flex items-center"><IconCheck className="w-6 h-6 text-purple-400 mr-3" /> Access a pre-vetted talent pool.</li>
                <li className="flex items-center"><IconCheck className="w-6 h-6 text-purple-400 mr-3" /> Reduce time-to-hire significantly.</li>
                <li className="flex items-center"><IconCheck className="w-6 h-6 text-purple-400 mr-3" /> Hire with data-backed confidence.</li>
            </ul>
             <a href="#cta" className="mt-8 inline-block bg-purple-500 text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-purple-600 transition-transform hover:scale-105 transform shadow-lg shadow-purple-500/20">
              Find Talent
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForRecruitersSection;
