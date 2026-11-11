import React from 'react';
import { ShieldCheck, ExternalLink } from 'lucide-react';
import { AWARDS, NEWS_ARTICLES } from '../data/portfolioData';

export const AwardsSection: React.FC = () => {
  return (
    <section id="awards" className="py-20 md:py-28 border-b border-white/20">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Heading: Awards only */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Awards
          </h2>
        </div>

        {/* Awards Cards with Glassy Black Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {AWARDS.map((award) => (
            <div
              key={award.id}
              className="glass-card-pop relative p-7 rounded-2xl flex flex-col justify-between"
            >
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-white/90 mb-3 font-mono font-medium">
                  <span className="text-white font-semibold">{award.organization}</span>
                  <span className="tabular-nums text-white px-2 py-0.5 rounded bg-white/10 border border-white/20">{award.year}</span>
                </div>

                <h3 className="text-xl font-bold text-white tracking-tight mb-2">
                  {award.title}
                </h3>

                <p className="text-sm text-neutral-100 leading-relaxed font-normal">
                  {award.description}
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-white/15 flex items-center justify-between text-xs text-white/90">
                <span className="text-white font-medium">
                  {award.organization}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-white font-semibold">
                  <ShieldCheck className="w-4 h-4 text-white" />
                  <span>Verified</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Me on the News Section */}
        <div className="pt-4">
          <div className="mb-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Me on the news:
            </h3>
          </div>

          {/* 6 Real News Links in Glassy Black Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NEWS_ARTICLES.map((article) => (
              <div
                key={article.id}
                className="glass-card-pop relative p-7 rounded-2xl flex flex-col justify-between"
              >
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-white/80 mb-3">
                    <span className="text-white font-bold uppercase tracking-wider">{article.outlet}</span>
                    <span className="font-mono text-white/70">{article.date}</span>
                  </div>

                  <h4 className="text-lg font-bold text-white tracking-tight mb-3 leading-snug">
                    {article.title}
                  </h4>

                  <p className="text-sm text-neutral-100 leading-relaxed font-normal mb-6">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/15 flex justify-between items-center">
                  <span className="text-xs font-medium text-white/70">
                    Official Coverage
                  </span>

                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors border border-white/25 cursor-pointer shadow-sm"
                  >
                    <span>Read Article</span>
                    <ExternalLink className="w-3.5 h-3.5 text-white" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
