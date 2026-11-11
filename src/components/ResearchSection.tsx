import React from 'react';
import { ExternalLink } from 'lucide-react';
import { RESEARCH_ITEMS } from '../data/portfolioData';

export const ResearchSection: React.FC = () => {
  return (
    <section id="research" className="py-20 md:py-28 border-b border-white/20">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading: Research only */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Research
          </h2>
        </div>

        {/* Clean, Uncluttered Research Card */}
        <div className="space-y-6">
          {RESEARCH_ITEMS.map((item) => (
            <div
              key={item.id}
              className="glass-card-pop relative p-8 rounded-2xl flex flex-col justify-between"
            >
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
                  {item.title}
                </h3>

                <p className="text-base text-white/90 font-medium mb-4">
                  {item.subtitle}
                </p>

                <p className="text-sm sm:text-base text-neutral-100 leading-relaxed font-normal mb-8 max-w-3xl">
                  {item.summary}
                </p>
              </div>

              {/* Action Buttons: Notion Research Paper & Presentation */}
              <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-semibold text-white/80">
                  {item.venue} · {item.year}
                </span>

                <div className="flex items-center gap-3">
                  <a
                    href={item.notionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-black bg-white hover:bg-neutral-200 rounded-xl transition-colors shadow-md"
                  >
                    <span>Read Paper on Notion</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  {item.canvaUrl && (
                    <a
                      href={item.canvaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-xl transition-colors border border-white/25"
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
