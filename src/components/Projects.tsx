import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';
import { ProjectDetailModal } from './ProjectDetailModal';

export const Projects: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const scrollToSlide = (index: number) => {
    const clampedIndex = Math.max(0, Math.min(index, PROJECTS.length - 1));
    setActiveIndex(clampedIndex);
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cards = container.querySelectorAll('[data-carousel-card]');
      const target = cards[clampedIndex] as HTMLElement | undefined;
      if (target) {
        const containerPaddingLeft = parseFloat(getComputedStyle(container).paddingLeft) || 24;
        container.scrollTo({
          left: Math.max(0, target.offsetLeft - containerPaddingLeft),
          behavior: 'smooth',
        });
      }
    }
  };

  const handleScrollUpdate = () => {
    if (!scrollContainerRef.current) return;
    const container = scrollContainerRef.current;
    const cards = Array.from(container.querySelectorAll('[data-carousel-card]')) as HTMLElement[];
    const containerLeft = container.scrollLeft;
    let closest = 0;
    let smallestDiff = Infinity;
    cards.forEach((card, idx) => {
      const diff = Math.abs(card.offsetLeft - containerLeft - 24);
      if (diff < smallestDiff) {
        smallestDiff = diff;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  };

  const handleStepLightbox = (direction: 'prev' | 'next') => {
    if (!lightboxProject) return;
    const currentIdx = PROJECTS.findIndex((p) => p.id === lightboxProject.id);
    if (currentIdx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (currentIdx + 1) % PROJECTS.length
        : (currentIdx - 1 + PROJECTS.length) % PROJECTS.length;
    setLightboxProject(PROJECTS[nextIdx]);
  };

  return (
    <section id="projects" className="bg-[#D2FD51] text-[#111116] py-20 md:py-28 border-b-2 border-[#111116] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Carousel Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#111116]/75 mb-2">
              Interactive Showcase · Click Any Card for Lightbox
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111116]">
              Selected Work
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="font-mono text-sm font-bold text-[#111116] mr-2">
              0{activeIndex + 1} / 0{PROJECTS.length}
            </span>

            <button
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="p-3 rounded-full bg-[#FAF7F2] text-[#111116] border-2 border-[#111116] shadow-[3px_3px_0px_#111116] hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === PROJECTS.length - 1}
              aria-label="Next project"
              className="p-3 rounded-full bg-[#111116] text-white border-2 border-[#111116] shadow-[3px_3px_0px_rgba(17,17,22,0.3)] hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Showcase Carousel Track */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScrollUpdate}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory px-6 md:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] pb-6 no-scrollbar cursor-grab active:cursor-grabbing"
      >
        {PROJECTS.map((project, idx) => (
          <article
            key={project.id}
            data-carousel-card
            className="vibrant-card-light snap-start shrink-0 w-[86vw] sm:w-[540px] lg:w-[620px] rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            {/* Media Container */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#111116] border-b-2 border-[#111116]">
              {project.youtubeId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0`}
                  title={project.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setLightboxProject(project)}
                  className="w-full h-full relative block text-left group cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${project.imagePosition || 'object-[50%_15%]'} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <span className="absolute bottom-4 right-4 flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#D2FD51] text-[#111116] border-2 border-[#111116] text-xs font-extrabold shadow-[3px_3px_0px_#111116]">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Open Lightbox</span>
                  </span>
                </button>
              )}
            </div>

            {/* Card Content */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-[#FAF7F2]">
              <div>
                {/* Unboxed Clean Metadata with Typographic Separator */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold text-neutral-700 mb-3">
                  <span className="text-[#1E4EE0]">0{idx + 1}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.role}</span>
                </div>

                <h3
                  onClick={() => setLightboxProject(project)}
                  className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111116] hover:text-[#1E4EE0] transition-colors mb-1.5 cursor-pointer"
                >
                  {project.title}
                </h3>

                <p className="text-sm font-bold text-[#111116]/85 mb-4">
                  {project.subtitle}
                </p>

                <p className="text-sm text-neutral-800 leading-relaxed font-normal mb-6">
                  {project.summary}
                </p>
              </div>

              <div className="pt-5 border-t-2 border-[#111116]/15 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.notionUrl && (
                    <a
                      href={project.notionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-full bg-[#1E4EE0] hover:bg-[#173fb8] text-white font-bold text-xs transition-colors border-2 border-[#111116]"
                    >
                      Read on Notion
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-full bg-white hover:bg-[#D2FD51] text-[#111116] font-bold text-xs transition-colors border-2 border-[#111116]"
                    >
                      {project.liveLabel || 'View Work'}
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setLightboxProject(project)}
                  className="px-4 py-2 rounded-full bg-[#111116] text-white hover:bg-[#1E4EE0] text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Full Lightbox</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D2FD51]" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Carousel Progress Pills */}
      <div className="max-w-7xl mx-auto px-6 mt-4 flex items-center gap-2">
        {PROJECTS.map((project, idx) => (
          <button
            key={project.id}
            onClick={() => scrollToSlide(idx)}
            aria-label={`Jump to ${project.title}`}
            className={`h-2.5 rounded-full transition-all cursor-pointer border border-[#111116] ${
              activeIndex === idx ? 'w-10 bg-[#111116]' : 'w-2.5 bg-white hover:bg-[#111116]/40'
            }`}
          />
        ))}
      </div>

      {/* Full-Screen Lightbox Detail View */}
      <ProjectDetailModal
        project={lightboxProject}
        onClose={() => setLightboxProject(null)}
        onPrev={() => handleStepLightbox('prev')}
        onNext={() => handleStepLightbox('next')}
      />
    </section>
  );
};
