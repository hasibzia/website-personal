import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { CVSection } from './components/CVSection';
import { ResearchSection } from './components/ResearchSection';
import { AwardsSection } from './components/AwardsSection';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [activePage, setActivePage] = useState<'home' | 'cv'>(() =>
    window.location.pathname === '/cv' || window.location.hash === '#/cv' ? 'cv' : 'home'
  );

  useEffect(() => {
    const syncRoute = () => {
      if (window.location.pathname === '/cv' || window.location.hash === '#/cv') {
        setActivePage('cv');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setActivePage('home');
      }
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const handleOpenCV = () => {
    if (window.location.pathname !== '/cv') {
      window.history.pushState(null, '', '/cv');
    }
    setActivePage('cv');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackHome = () => {
    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState(null, '', '/');
    }
    setActivePage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (sectionId: string) => {
    if (activePage !== 'home') {
      window.history.pushState(null, '', '/');
      setActivePage('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#1E4EE0] text-[#111116] selection:bg-[#D2FD51] selection:text-[#111116]">
      {/* Top Navigation */}
      <Header 
        onOpenContact={() => setIsContactOpen(true)}
        onNavigate={handleNavigate}
        onOpenCV={handleOpenCV}
        activePage={activePage}
      />

      {/* Main Content or Dedicated CV Sub-Page */}
      <main>
        {activePage === 'cv' ? (
          <CVSection onBackHome={handleBackHome} />
        ) : (
          <>
            {/* 1. Electric Cobalt Hero & Speaking Video */}
            <Hero 
              onOpenContact={() => setIsContactOpen(true)}
              onOpenCV={handleOpenCV}
            />

            {/* 2. Acid Lime Horizontal Showcase Carousel + Full-Screen Lightbox */}
            <Projects />

            {/* 3. Warm Coral Awards & Me on the News */}
            <AwardsSection />

            {/* 4. Editorial Ivory Research Showcase */}
            <ResearchSection />
          </>
        )}
      </main>

      {/* Acid Lime Interactive Contact Footer */}
      <Footer 
        onOpenContact={() => setIsContactOpen(true)}
        onNavigate={handleNavigate}
        onOpenCV={handleOpenCV}
      />

      {/* Contact Dialog */}
      <ContactModal 
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
