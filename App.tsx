
import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { StepCard } from './components/StepCard';
import { SampleScreen } from './components/SampleScreen';
import { GUIDE_DATA } from './constants';
import type { SectionData } from './types';
import { ArrowLeftIcon } from './components/Icons';

const Section: React.FC<{ section: SectionData, index: number, onShowSample: (context: string) => void }> = ({ section, index, onShowSample }) => {
  return (
    <section 
      id={section.id} 
      className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200/80 mb-12 scroll-mt-24 last:mb-0"
    >
      <header className="flex items-center gap-4 mb-8">
        <div className="flex-shrink-0 w-16 h-16 bg-blue-100 text-[#0057B8] rounded-full flex items-center justify-center">
          <span className="text-3xl font-extrabold">{index + 1}</span>
        </div>
        <h2 className="text-3xl font-bold text-gray-800">
           {`Bước ${index + 1}: `}
           <span className="text-[#0057B8]">{section.phase ? `${section.phase} => ${section.task}` : section.task}</span>
        </h2>
      </header>

      <div className="space-y-6">
          {section.steps.map((step) => (
            <div key={step.id} id={step.id} className="scroll-mt-32">
              <StepCard step={step} onShowSample={onShowSample} />
            </div>
          ))}
      </div>

    </section>
  );
};

function App() {
  const [activeSectionId, setActiveSectionId] = useState<string | null>(GUIDE_DATA[0]?.id || null);
  const [view, setView] = useState('guide');
  const [sampleContext, setSampleContext] = useState<string | null>(null);
  const [returnToStepId, setReturnToStepId] = useState<string | null>(null);

  const showSampleView = (context: string) => {
    // Extract the step ID from the context (e.g., "4.1-0" -> "4.1") to scroll back later
    const stepId = context.substring(0, context.lastIndexOf('-'));
    setReturnToStepId(stepId);
    
    setSampleContext(context);
    setView('sample');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const showGuideView = () => {
    setView('guide');
    setSampleContext(null);
  };

  // Effect to restore scroll position when returning to guide view
  useEffect(() => {
    if (view === 'guide' && returnToStepId) {
      // Small timeout to ensure DOM is rendered
      const timer = setTimeout(() => {
        const element = document.getElementById(returnToStepId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        setReturnToStepId(null); // Reset after scrolling
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [view, returnToStepId]);

  const handleNavItemClick = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  
  const handleScroll = useCallback(() => {
    const scrollOffset = 120; 
    let newActiveSectionId: string | null = null;

    for (const section of [...GUIDE_DATA].reverse()) {
      const element = document.getElementById(section.id);
      if (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top <= scrollOffset) {
          newActiveSectionId = section.id;
          break;
        }
      }
    }
    
    if (newActiveSectionId === null && GUIDE_DATA.length > 0) {
        newActiveSectionId = GUIDE_DATA[0].id;
    }

    setActiveSectionId(newActiveSectionId);
  }, []);


  useEffect(() => {
    if (view === 'guide') {
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
    }
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll, view]);

  if (view === 'sample') {
    if (sampleContext === '4.1-1') {
      return <SampleScreen onBack={showGuideView} initialView="classroom" context={sampleContext} />;
    }
    return <SampleScreen onBack={showGuideView} context={sampleContext} />;
  }

  return (
    <div className="bg-[#F4F7FC] min-h-screen text-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <main className="py-16 lg:py-24">
          <header className="max-w-7xl mx-auto mb-16 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#002D69] tracking-tight">
              QUY TRÌNH LMS
            </h1>
            <p className="mt-2 text-lg text-gray-600">
              Hướng dẫn các bước chuẩn bị học liệu và dạy học trực tuyến
            </p>
          </header>
          
          <div className="relative max-w-7xl mx-auto lg:grid lg:grid-cols-12 lg:gap-12">
            <aside className="hidden lg:block lg:col-span-4 xl:col-span-3">
              <div className="sticky top-24">
                <Sidebar sections={GUIDE_DATA} activeSectionId={activeSectionId} onNavItemClick={handleNavItemClick} />
              </div>
            </aside>
            <div className="lg:col-span-8 xl:col-span-9">
              {GUIDE_DATA.map((section, index) => (
                <Section section={section} index={index} key={section.id} onShowSample={showSampleView} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
