import React, { useState } from 'react';
import { SHELF_BOOKS } from '../data/portfolioData';

export const BookReadingsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'Reading' | 'Finished'>('all');

  const filteredBooks = activeTab === 'all'
    ? SHELF_BOOKS
    : SHELF_BOOKS.filter(b => b.status === activeTab);

  return (
    <section id="readings" className="bg-[#1E4EE0] text-white py-20 md:py-28 border-b-2 border-[#111116]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header with Title and White-Only Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-2">
              Readings
            </h2>
            <p className="text-xs sm:text-sm text-white/85 font-mono font-semibold">
              Library of Alexandria Shelf · {SHELF_BOOKS.length} Volumes
            </p>
          </div>

          {/* Reading & Finished Tabs in White Only */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-[#111116] border-2 border-white/30">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'all'
                  ? 'bg-white text-[#111116] shadow-sm'
                  : 'text-white hover:text-white/80'
              }`}
            >
              All ({SHELF_BOOKS.length})
            </button>

            <button
              onClick={() => setActiveTab('Reading')}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'Reading'
                  ? 'bg-white text-[#111116] shadow-sm'
                  : 'text-white hover:text-white/80'
              }`}
            >
              Reading (2)
            </button>

            <button
              onClick={() => setActiveTab('Finished')}
              className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'Finished'
                  ? 'bg-white text-[#111116] shadow-sm'
                  : 'text-white hover:text-white/80'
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
              className="vibrant-card-ink group rounded-2xl p-4 flex flex-col justify-between"
            >
              {/* Actual Book Cover from Hasib's Bookshelf */}
              <div className="relative aspect-[3/4.2] w-full rounded-xl overflow-hidden mb-4 border border-white/20 bg-black flex items-center justify-center select-none">
                <img
                  src={book.coverImage}
                  alt={`${book.title} cover`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                  loading="lazy"
                />
              </div>

              {/* Title, Author & White-Only Status Label */}
              <div className="flex flex-col justify-between flex-1">
                <div className="mb-1.5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-white">
                    {book.status}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-white tracking-tight leading-snug line-clamp-2">
                    {book.title}
                  </h3>
                  <p className="text-xs text-white/75 mt-1 font-medium">
                    {book.author}
                  </p>
                  {book.subtitle && (
                    <p className="text-[11px] text-white/55 mt-0.5 line-clamp-1 italic">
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
