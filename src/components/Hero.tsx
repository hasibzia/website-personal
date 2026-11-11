import React from 'react';
import { Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenContact: () => void;
  onNavigate?: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  return (
    <section id="hero" className="relative pt-12 pb-20 md:py-24 border-b border-white/20 overflow-hidden">
      
      {/* Subtle radial ambient light sheen in background */}
      <div 
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[850px] h-[500px] bg-gradient-to-b from-white/10 to-transparent rounded-full blur-3xl opacity-60"
        aria-hidden="true" 
      />

      <div className="max-w-6xl mx-auto px-6">
        
        {/* Main 2-Column Split: Editorial on Left, Speaking Video on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Clean Name */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05] mb-3">
              {PERSONAL_INFO.name}
            </h1>

            {/* Title: 3x National Champion */}
            <div className="text-xl sm:text-2xl font-semibold text-white/90 tracking-tight mb-6">
              3x National Champion
            </div>

            {/* Space for Bio */}
            <div className="min-h-[4rem] mb-6 flex flex-col justify-center">
              {PERSONAL_INFO.bio ? (
                <p className="text-base text-neutral-100 font-normal leading-relaxed max-w-xl">
                  {PERSONAL_INFO.bio}
                </p>
              ) : (
                <p className="text-sm text-neutral-400 font-light italic max-w-xl">
                  {/* Bio space reserved for Hasib Zia */}
                </p>
              )}
            </div>

            {/* Primary Action Button: Contact Only */}
            <div className="flex items-center gap-3">
              <button
                onClick={onOpenContact}
                className="px-6 py-2.5 text-xs font-bold text-black bg-white hover:bg-neutral-200 rounded-full transition-all duration-200 cursor-pointer shadow-[0_4px_25px_rgba(255,255,255,0.25)] flex items-center gap-2 whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-black" />
                <span>Contact</span>
              </button>
            </div>

            {/* Direct Inquiries line */}
            <div className="mt-8 pt-6 border-t border-white/15 flex items-center gap-3 text-xs">
              <span className="text-white/70 font-medium">Direct Inquiries:</span>
              <button 
                onClick={onOpenContact}
                className="text-white font-semibold hover:underline underline-offset-4 cursor-pointer"
              >
                {PERSONAL_INFO.email}
              </button>
            </div>

          </div>

          {/* Right Column: Embedded Speaking Video in Apple Glass Frame */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl p-2.5 bg-gradient-to-b from-white/25 via-white/10 to-transparent border border-white/25 shadow-[0_24px_60px_rgba(0,0,0,0.95)] backdrop-blur-2xl">
              
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none" />

              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-black border border-white/20 shadow-2xl">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${PERSONAL_INFO.speakingVideoId}?rel=0`}
                  title="Hasib Zia Speaking"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Caption Under Video */}
              <div className="mt-3 px-2 flex items-center justify-between text-xs text-white/80">
                <span className="font-semibold text-white">Hasib Zia · National Champion Speech</span>
                <span className="font-mono text-[11px] text-white/60">Limerick, Ireland</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
