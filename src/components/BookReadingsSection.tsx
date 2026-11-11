import React, { useState } from 'react';
import { SHELF_BOOKS } from '../data/portfolioData';

export const BookReadingsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'Reading' | 'Finished'>('all');

  const filteredBooks = activeTab === 'all'
    ? SHELF_BOOKS
    : SHELF_BOOKS.filter(b => b.status === activeTab);

  return (
    <section id="readings" className="py-20 md:py-28 border-b border-white/20">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header with Title and Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
              Readings
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 font-mono">
              Library of Alexandria Shelf · {SHELF_BOOKS.length} Volumes
            </p>
          </div>

          {/* Reading & Finished Tabs in White Only */}
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/[0.06] border border-white/20 backdrop-blur-xl">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              All ({SHELF_BOOKS.length})
            </button>

            <button
              onClick={() => setActiveTab('Reading')}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                activeTab === 'Reading'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Reading (2)
            </button>

            <button
              onClick={() => setActiveTab('Finished')}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                activeTab === 'Finished'
                  ? 'bg-white text-black shadow-md'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Finished (6)
            </button>
          </div>
        </div>

        {/* 8 Books Grid with Actual Covers */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredBooks.map((book) => (
            <div
              key={book.id}
              className="glass-card-pop group relative rounded-2xl p-4 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(255,255,255,0.08)]"
            >
              {/* Actual Book Cover from Hasib's Bookshelf */}
              <div className="relative aspect-[3/4.2] w-full rounded-xl overflow-hidden shadow-2xl mb-4 border border-white/25 bg-black flex items-center justify-center select-none group-hover:border-white/50 transition-colors">
                <img
                  src={book.coverImage}
                  alt={`${book.title} cover`}
                  className="w-full h-full object-cover filter contrast-105 group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  loading="lazy"
                />
                
                {/* Subtle sheen highlight on top edge */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
              </div>

              {/* Title, Author & White-Only Status Tag */}
              <div className="flex flex-col justify-between flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/10 text-white border border-white/30">
                    {book.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white tracking-tight leading-snug line-clamp-2">
                    {book.title}
                  </h3>
                  <p className="text-xs text-white/70 mt-1 font-medium">
                    {book.author}
                  </p>
                  {book.subtitle && (
                    <p className="text-[11px] text-white/50 mt-0.5 line-clamp-1 italic">
                      {book.subtitle}
                    </p>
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
