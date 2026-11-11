import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-2xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-neutral-950 border border-white/30 shadow-[0_25px_70px_rgba(0,0,0,0.98)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent" />

        <button
          onClick={onClose}
          aria-label="Close project modal"
          className="absolute top-5 right-5 p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs text-white/90 font-mono mb-3">
          <span className="text-white font-bold">{project.category}</span>
          <span>·</span>
          <span>{project.year}</span>
          <span>·</span>
          <span className="text-white font-semibold">{project.role}</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2">
          {project.title}
        </h2>
        <p className="text-base text-white/90 font-medium mb-6">
          {project.subtitle}
        </p>

        <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-neutral-900 border border-white/20 mb-6">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
        </div>

        <div className="space-y-4 mb-6 text-sm text-neutral-100 leading-relaxed font-normal">
          <p>{project.description}</p>
        </div>

        {project.highlights && project.highlights.length > 0 && (
          <div className="mb-6">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Key Details
            </h3>
            <ul className="space-y-2 text-sm text-white/90 list-disc list-inside">
              {project.highlights.map((highlight, index) => (
                <li key={index} className="leading-relaxed text-neutral-100">
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/15">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-black bg-white hover:bg-neutral-200 rounded-xl transition-colors shadow-md"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Presentation</span>
            </a>
          )}
          
          <button
            onClick={onClose}
            className="text-xs text-white/80 hover:text-white font-medium transition-colors cursor-pointer"
          >
            Close window
          </button>
        </div>

      </div>
    </div>
  );
};
