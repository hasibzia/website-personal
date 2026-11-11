import React, { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';
import { ProjectDetailModal } from './ProjectDetailModal';

export const Projects: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 md:py-28 border-b border-white/20">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Projects
          </h2>
        </div>

        {/* 2 Project Cards with Glass Finish and Video Embed */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="glass-card-pop group relative rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              {/* Gloss highlight rim on top */}
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent group-hover:via-white/80 transition-all duration-300 pointer-events-none" />
              
              {/* Media Showcase: If project has YouTube ID, embed directly; otherwise render image with click modal */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-900 border-b border-white/20">
                {project.youtubeId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0`}
                    title={project.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div 
                    onClick={() => setActiveProject(project)}
                    className="w-full h-full cursor-pointer relative"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover filter contrast-110 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                    <div className="absolute top-4 left-4 text-xs text-white font-mono font-semibold px-3 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/30 shadow-lg">
                      {project.category} · {project.year}
                    </div>

                    <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 group-hover:bg-white text-white group-hover:text-black flex items-center justify-center transition-all duration-200 border border-white/30 group-hover:border-white shadow-lg">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-white/80 mb-2 font-medium">
                    <span>{project.role}</span>
                    <span className="font-mono text-white/60">{project.year}</span>
                  </div>

                  <h3 
                    onClick={() => setActiveProject(project)}
                    className="text-2xl font-extrabold tracking-tight text-white group-hover:text-neutral-100 transition-colors mb-1 cursor-pointer"
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/90 mb-4 font-medium">
                    {project.subtitle}
                  </p>

                  <p className="text-sm text-neutral-100 leading-relaxed font-normal mb-6">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/15 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {project.notionUrl && (
                      <a
                        href={project.notionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white font-bold text-xs transition-colors border border-white/30"
                      >
                        Read on Notion
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-colors border border-white/20"
                      >
                        {project.youtubeId ? 'Watch on YouTube' : 'Canva Deck'}
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => setActiveProject(project)}
                    className="text-xs text-white font-bold hover:underline underline-offset-4 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
