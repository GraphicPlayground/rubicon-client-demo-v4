import React from 'react';
import { Project, ViewName } from '../types';
import { projectsData } from '../data/mockData';
import { ArrowUpRight } from 'lucide-react';
import { LayoutShell } from './LayoutShell';

interface PortfolioProps {
  onProjectClick: (project: Project) => void;
  onNavigate?: (view: ViewName) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onProjectClick, onNavigate }) => {
  return (
    <section id="portfolio" className="py-24 bg-rubicon-dark text-white">
      <LayoutShell>
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h4 className="text-rubicon-orange font-black uppercase tracking-[0.3em] text-sm mb-4 animate-fade-in-up">Our Work</h4>
            <h2 className="font-serif text-5xl md:text-6xl animate-fade-in-delayed">
              Captivating <br />
              <span className="italic text-white/50">Environments</span>
            </h2>
          </div>
          <button
            onClick={() => onNavigate?.('projects')}
            className="hidden md:block text-sm font-bold uppercase tracking-widest border-b border-rubicon-orange pb-1 hover:text-rubicon-orange transition-colors mt-8 md:mt-0"
          >
            View All Projects
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {projectsData.slice(0, 5).map((project) => (
            <div
              key={project.id}
              onClick={() => onProjectClick(project)}
              className={`group relative overflow-hidden cursor-pointer ${project.size || 'col-span-1'} 
                transform transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] hover:scale-[1.02] hover:shadow-2xl hover:z-10`}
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

        <div className="mt-12 md:hidden text-center">
          <button
            onClick={() => onNavigate?.('projects')}
            className="text-sm font-bold uppercase tracking-widest border-b border-rubicon-orange pb-1 hover:text-rubicon-orange transition-colors"
          >
            View All Projects
          </button>
        </div>
      </LayoutShell>
    </section>
  );
};