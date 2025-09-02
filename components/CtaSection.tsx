
import React from 'react';

const CtaSection: React.FC = () => {
  return (
    <section id="cta" className="py-20 sm:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative text-center bg-gray-900 rounded-2xl p-12 overflow-hidden border border-slate-800">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-transparent opacity-30 animate-[spin_10s_linear_infinite]"></div>
            <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter">Start Building Your Legacy on Sui Today.</h2>
                <p className="mt-4 max-w-xl mx-auto text-lg text-slate-400">
                    Whether you're proving your talent or finding it, the future of professional identity starts here.
                </p>
                <div className="mt-8">
                    {/* <!-- Sui Wallet Connect Button would go here --> */}
                    <button className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-10 py-4 rounded-md text-xl font-bold hover:opacity-90 transition-opacity transform hover:scale-105">
                        Mint Your Sui Vita
                    </button>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
