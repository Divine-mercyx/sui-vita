
import React from 'react';

const ProblemCard: React.FC<{ title: string; description: string; }> = ({ title, description }) => (
    <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="mt-2 text-slate-400">{description}</p>
    </div>
);

const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">The Traditional Resume is Broken.</h2>
          <p className="mt-4 text-lg text-slate-400">
            In a world of verifiable digital achievement, we're still relying on self-reported, static documents. It's time for an upgrade.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <ProblemCard 
            title="Prone to Exaggeration"
            description="Studies show over 75% of resumes contain misleading information. Trust is the first casualty."
          />
          <ProblemCard 
            title="Static & Outdated"
            description="A PDF can't capture your latest contributions, side-projects, or your evolving skillset."
          />
          <ProblemCard 
            title="Fails to Show Real Skills"
            description="It's a list of claims, not a demonstration of ability. Soft skills and real-world impact are lost."
          />
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
