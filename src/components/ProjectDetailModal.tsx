import React, { useEffect } from 'react';
import { X, ExternalLink, ArrowLeft, ArrowRight } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111116] text-white flex flex-col overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} full screen lightbox`}
    >
      {/* Top Lightbox Bar */}
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#111116]/95 backdrop-blur-md border-b border-white/15">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-neutral-300 truncate">
          <span className="text-[#D2FD51] font-bold">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
          <span aria-hidden="true">·</span>
          <span className="text-white">{project.role}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onPrev && (
            <button
              onClick={onPrev}
              aria-label="Previous work in lightbox"
              className="p-2.5 rounded-full bg-white/10 hover:bg-[#D2FD51] hover:text-[#111116] text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          {onNext && (
            <button
              onClick={onNext}
              aria-label="Next work in lightbox"
              className="p-2.5 rounded-full bg-white/10 hover:bg-[#D2FD51] hover:text-[#111116] text-white transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Close full screen lightbox"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#111116] hover:bg-[#D2FD51] font-extrabold text-xs transition-colors cursor-pointer ml-2"
          >
            <X className="w-4 h-4" />
            <span>Close</span>
          </button>
        </div>
      </div>

      {/* Main Lightbox Content Canvas */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        
        {/* Left/Main High-Resolution Media Frame */}
        <div className="lg:col-span-7">
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-black border-2 border-[#D2FD51]/60 shadow-2xl">
            {project.youtubeId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0`}
                title={project.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${project.imagePosition || 'object-[50%_15%]'}`}
              />
            )}
          </div>
        </div>

        {/* Right Editorial Narrative & Links */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-3">
            {project.title}
          </h2>
          <p className="text-base sm:text-lg font-bold text-[#D2FD51] mb-6">
            {project.subtitle}
          </p>

          <p className="text-sm sm:text-base text-neutral-200 leading-relaxed mb-8">
            {project.description}
          </p>

          {project.highlights && project.highlights.length > 0 && (
            <div className="mb-8 p-5 rounded-2xl bg-white/[0.05] border border-white/15">
              <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#D2FD51] mb-3">
                Key Highlights
              </h3>
              <ul className="space-y-2.5 text-sm text-neutral-100">
                {project.highlights.map((highlight, index) => (
                  <li key={index} className="leading-relaxed flex items-start gap-2.5">
                    <span className="text-[#D2FD51] font-bold mt-0.5" aria-hidden="true">·</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/15">
            {project.notionUrl && (
              <a
                href={project.notionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 text-xs font-extrabold text-[#111116] bg-[#D2FD51] hover:bg-white rounded-full transition-colors"
              >
                <span>Read on Notion</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 text-xs font-bold text-white bg-[#1E4EE0] hover:bg-[#3577F6] rounded-full transition-colors border border-white/25"
              >
                <span>{project.liveLabel || 'Open External Link'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
