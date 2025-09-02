
import React from 'react';

const TestimonialCard: React.FC<{ quote: string; name: string; title: string; avatar: string; type: 'Builder' | 'Recruiter' }> = ({ quote, name, title, avatar, type }) => (
    <div className={`relative bg-slate-800/50 p-8 rounded-lg border ${type === 'Builder' ? 'border-cyan-500/30' : 'border-purple-500/30'}`}>
        <div className={`absolute top-2 right-2 text-xs font-bold px-2 py-1 rounded-full ${type === 'Builder' ? 'bg-cyan-500/20 text-cyan-300' : 'bg-purple-500/20 text-purple-300'}`}>{type}</div>
        <p className="text-slate-300 text-lg">"{quote}"</p>
        <div className="flex items-center mt-6">
            <img className="w-12 h-12 rounded-full" src={avatar} alt={name} />
            <div className="ml-4">
                <p className="font-bold text-white">{name}</p>
                <p className="text-sm text-slate-400">{title}</p>
            </div>
        </div>
    </div>
);


const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Trusted by the Innovators</h2>
           <p className="mt-4 text-lg text-slate-400">
            Hear from the builders and recruiters shaping the future of work.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <TestimonialCard
                quote="Sui Vita is a game-changer. I no longer have to explain my contributions; recruiters see the proof on-chain. It's the portfolio I've always wanted."
                name="Anya Sharma"
                title="Lead Dev @ SuiMonkeys"
                avatar="https://picsum.photos/seed/testimonial1/100"
                type="Builder"
            />
             <TestimonialCard
                quote="The quality of candidates we've found through Sui Vita is unparalleled. Filtering by verifiable skills has cut our hiring time in half."
                name="David Chen"
                title="Head of Talent @ Web3 Ventures"
                avatar="https://picsum.photos/seed/testimonial2/100"
                type="Recruiter"
            />
             <TestimonialCard
                quote="Finally, a way to showcase my DAO contributions and freelance bounties in one place. My Sui Vita reflects my true value in the ecosystem."
                name="Elena Rodriguez"
                title="DAO Contributor & Security Auditor"
                avatar="https://picsum.photos/seed/testimonial3/100"
                type="Builder"
            />
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
