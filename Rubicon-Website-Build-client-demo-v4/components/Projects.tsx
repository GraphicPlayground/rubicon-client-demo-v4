import React, { useEffect } from 'react';
import { Project } from '../types';
import { projectsData } from '../data/mockData';
import { ArrowUpRight } from 'lucide-react';
import { LayoutShell } from './LayoutShell';

interface ProjectsProps {
  onProjectClick: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onProjectClick }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-rubicon-dark min-h-screen text-white">
      {/* Header */}
      <section className="relative bg-rubicon-dark overflow-hidden">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-rubicon-dark via-rubicon-dark/95 to-black/60"></div>

        {/* Content */}
        <LayoutShell className="pt-32 md:pt-40 pb-16 md:pb-24">
          <div className="max-w-4xl">
            <h4 className="text-rubicon-orange font-black uppercase tracking-[0.2em] text-sm mb-4 animate-fade-in-up">
              Our Portfolio
            </h4>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] tracking-[-0.02em] mb-6 md:mb-8 animate-fade-in-delayed">
              Environments that <br />
              <span className="italic opacity-60">Captivate.</span>
            </h1>
            <p className="text-base md:text-lg text-white/75 font-light leading-relaxed max-w-2xl animate-fade-in-delayed" style={{ animationDelay: '0.4s' }}>
              A curated selection of our most recent transformations. Each project represents a unique partnership and a tailored solution to complex operational challenges.
            </p>
          </div>
        </LayoutShell>
      </section>

      {/* Projects Grid */}
      <LayoutShell className="pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project) => (
            <div
              key={project.id}
              onClick={() => onProjectClick(project)}
              className="group relative overflow-hidden cursor-pointer aspect-[4/3] transform transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] hover:scale-[1.02] hover:shadow-2xl hover:z-10"
            >
              {/* Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                style={{ backgroundImage: `url(${project.imageUrl})` }}
              ></div>

              {/* Overlay - Darkens on hover */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/70 transition-colors duration-500"></div>

              {/* Hover Icon */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 text-white group-hover:border-white group-hover:text-white transition-colors duration-300">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-6 left-6 max-w-[80%] opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <div className="text-left">
                  <h3 className="text-3xl font-serif text-white mb-1">
                    {project.title}
                  </h3>
                  {project.location && (
                    <p className="text-rubicon-orange font-sans text-s">
                      {project.location}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </LayoutShell>

      {/* CTA */}
      <section className="bg-rubicon-dark py-24 text-white text-center border-t border-white/10 mt-24">
        <LayoutShell>
          <h2 className="font-serif text-4xl mb-8">Have a project in mind?</h2>
          <a href="#contact" className="inline-block px-10 py-4 border border-white/30 bg-white/5 backdrop-blur-md hover:bg-white hover:text-rubicon-dark transition-all duration-300 font-bold uppercase tracking-[0.2em] text-xs rounded-sm">
            Start a Conversation
          </a>
        </LayoutShell>
      </section>
    </div>
  );
};