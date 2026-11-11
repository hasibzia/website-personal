import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { CVSection } from './components/CVSection';
import { ResearchSection } from './components/ResearchSection';
import { AwardsSection } from './components/AwardsSection';
import { BookReadingsSection } from './components/BookReadingsSection';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-[#F5F5F7] font-sans selection:bg-white/20 selection:text-white">
      {/* Top Navigation */}
      <Header 
        onOpenContact={() => setIsContactOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Main Content Area */}
      <main>
        {/* Hero / Landing Stage */}
        <Hero 
          onOpenContact={() => setIsContactOpen(true)}
          onNavigate={handleNavigate}
        />

        {/* Selected Projects Showcase */}
        <Projects />

        {/* Awards & Distinctions (Next to Projects) */}
        <AwardsSection />

        {/* Research & Publications */}
        <ResearchSection />

        {/* Curriculum Vitae (Experience & Education) */}
        <CVSection />

        {/* Book Readings & Intellectual Shelf */}
        <BookReadingsSection />
      </main>

      {/* Footer */}
      <Footer 
        onOpenContact={() => setIsContactOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Contact Drawer / Modal */}
      <ContactModal 
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
