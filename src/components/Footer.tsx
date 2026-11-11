import React from 'react';
import { ArrowUp, Linkedin, Instagram, Github, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FooterProps {
  onOpenContact: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact, onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-black border-t border-white/20 py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/15">
          {/* Brand: Hasib Zia only without description */}
          <div>
            <div className="text-xl font-bold text-white tracking-tight">
              {PERSONAL_INFO.name}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-semibold text-white/90">
            <button 
              onClick={() => onNavigate('projects')} 
              className="text-white hover:underline underline-offset-4 cursor-pointer"
            >
              Projects
            </button>
            <button 
              onClick={() => onNavigate('awards')} 
              className="text-white hover:underline underline-offset-4 cursor-pointer"
            >
              Awards
            </button>
            <button 
              onClick={() => onNavigate('research')} 
              className="text-white hover:underline underline-offset-4 cursor-pointer"
            >
              Research
            </button>
            <button 
              onClick={() => onNavigate('cv')} 
              className="text-white hover:underline underline-offset-4 cursor-pointer"
            >
              Curriculum Vitae
            </button>
            <button 
              onClick={() => onNavigate('readings')} 
              className="text-white hover:underline underline-offset-4 cursor-pointer"
            >
              Readings
            </button>
            <button 
              onClick={onOpenContact} 
              className="text-white underline underline-offset-4 cursor-pointer font-bold"
            >
              Contact
            </button>
          </div>

          {/* Connect & Socials */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-white/70 mr-1">Connect:</span>
            
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hasib Zia LinkedIn"
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors border border-white/20"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hasib Zia Instagram"
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors border border-white/20"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hasib Zia GitHub"
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors border border-white/20"
            >
              <Github className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenContact}
              aria-label="Email Hasib Zia"
              className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors border border-white/20 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Bar: Location Limerick, Ireland */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/80 font-mono">
          <div>
            Hasib Zia © 2026. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-white font-medium">
              Limerick, Ireland
            </span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-white hover:underline underline-offset-4 transition-colors cursor-pointer font-semibold"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
