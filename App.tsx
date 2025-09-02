
import React, { useState } from 'react';
import { ViewMode } from './types';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import HowItWorksSection from './components/HowItWorksSection';
import WhySuiVitaSection from './components/WhySuiVitaSection';
import ForBuildersSection from './components/ForBuildersSection';
import ForRecruitersSection from './components/ForRecruitersSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.Builder);

  return (
    <div className="bg-slate-900 overflow-x-hidden">
      <Header viewMode={viewMode} setViewMode={setViewMode} />
      <main>
        <HeroSection viewMode={viewMode} />
        <ProblemSection />
        <HowItWorksSection />
        <WhySuiVitaSection />
        <ForBuildersSection />
        <ForRecruitersSection />
        <TestimonialsSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
