import React, { useState } from 'react';
import { 
  Mail, 
  Linkedin, 
  Instagram, 
  Menu, 
  X, 
  FolderKanban, 
  Trophy, 
  GraduationCap, 
  FileText, 
  BookOpen 
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeaderProps {
  onOpenContact: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenContact, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Projects', id: 'projects', icon: FolderKanban },
    { label: 'Awards', id: 'awards', icon: Trophy },
    { label: 'Research', id: 'research', icon: GraduationCap },
    { label: 'Curriculum Vitae', id: 'cv', icon: FileText },
    { label: 'Readings', id: 'readings', icon: BookOpen },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-2xl bg-black/90 border-b border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.9)] transition-all">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        
        {/* Brand: Clean Wordmark without secondary span tag */}
        <button 
          onClick={() => handleNavClick('hero')}
          className="text-lg font-bold tracking-tight text-white hover:text-white/90 transition-colors whitespace-nowrap shrink-0 flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded-sm"
        >
          <span>{PERSONAL_INFO.name}</span>
        </button>

        {/* Navigation Links: Rounded Pill Buttons with Standout Icons */}
        <nav className="hidden lg:flex items-center gap-2.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button 
                key={item.id}
                onClick={() => handleNavClick(item.id)} 
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/20 hover:border-white/45 text-white/90 hover:text-white transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 text-xs font-semibold shadow-[0_2px_10px_rgba(255,255,255,0.03)]"
              >
                <Icon className="w-3.5 h-3.5 text-white" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Social & Contact */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hasib Zia LinkedIn Profile"
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors border border-white/20 hover:border-white/40"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href={PERSONAL_INFO.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hasib Zia Instagram Profile"
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors border border-white/20 hover:border-white/40"
          >
            <Instagram className="w-4 h-4" />
          </a>

          <button
            onClick={onOpenContact}
            className="flex items-center gap-2 px-4 py-1.5 text-xs font-semibold text-black bg-white hover:bg-neutral-200 border border-white rounded-full transition-all shadow-[0_2px_15px_rgba(255,255,255,0.2)] cursor-pointer whitespace-nowrap font-bold"
          >
            <Mail className="w-3.5 h-3.5 text-black" />
            <span>Contact</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white/90 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden px-6 py-4 bg-black/95 border-b border-white/20 flex flex-col gap-2.5 text-sm font-semibold text-white">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-left text-white transition-colors cursor-pointer"
              >
                <Icon className="w-4 h-4 text-white" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Mobile visible navigation quick bar with rounded pills */}
      <div className="lg:hidden flex items-center gap-2 px-4 py-2.5 overflow-x-auto border-t border-white/15 bg-white/[0.04] text-xs font-medium text-white/90 whitespace-nowrap no-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/20 text-white hover:bg-white/15 transition-colors shrink-0 text-[11px] font-semibold"
            >
              <Icon className="w-3 h-3 text-white" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
