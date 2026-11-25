import React from 'react';
import { ExternalLink } from 'lucide-react';
import { RESEARCH_ITEMS } from '../data/portfolioData';

export const ResearchSection: React.FC = () => {
  return (
    <section id="research" className="bg-[#FAF7F2] text-[#111116] py-20 md:py-28 border-b-2 border-[#111116]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="mb-12">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111116]">
            Research
          </h2>
        </div>

        {/* High-Contrast Cobalt Research Card */}
        <div className="space-y-6">
          {RESEARCH_ITEMS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-[#1E4EE0] text-white border-2 border-[#111116] shadow-[8px_8px_0px_#111116] p-8 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-mono font-bold text-[#D2FD51] mb-3">
                  {item.venue} · {item.year}
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
                  {item.title}
                </h3>

                <p className="text-base sm:text-lg text-[#D2FD51] font-bold mb-5">
                  {item.subtitle}
                </p>

                <p className="text-sm sm:text-base text-white/90 leading-relaxed font-normal mb-8 max-w-3xl">
                  {item.summary}
                </p>
              </div>

              {/* Action Buttons: Notion Paper & Canva Presentation */}
              <div className="pt-6 border-t border-white/25 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-mono font-semibold text-white/85">
                  Primary Economic Research
                </span>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={item.notionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vibrant-btn-primary flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold rounded-full whitespace-nowrap shrink-0"
                  >
                    <span>Read Paper on Notion</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  {item.canvaUrl && (
                    <a
                      href={item.canvaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-[#111116] bg-[#FAF7F2] hover:bg-white rounded-full transition-colors border-2 border-[#111116] shadow-[3px_3px_0px_#111116] whitespace-nowrap shrink-0"
                    >
                      <span>Canva Presentation</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
