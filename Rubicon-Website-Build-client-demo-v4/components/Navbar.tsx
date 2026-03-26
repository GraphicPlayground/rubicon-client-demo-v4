import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Logo } from './Logo';
import { NavItem, ViewName, Project } from '../types';
import { projectsData } from '../data/mockData';

interface NavbarProps {
  onNavigate?: (view: ViewName) => void;
  onOpenProject?: (project: Project) => void;
  currentView?: ViewName;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenProject, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: NavItem[] = [
    { label: 'Home', href: '#home', view: 'home' },
    { label: 'Approach', href: '#strategy', view: 'strategy' },
    { label: 'Projects', href: '#portfolio', view: 'projects' },
    { label: 'About', href: '#about', view: 'about' },
    { label: 'Contact', href: '#contact', view: 'contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent, link: NavItem) => {
    if (onNavigate && link.view) {
      if (link.view !== 'home') {
        e.preventDefault();
        onNavigate(link.view);
      } else {
        e.preventDefault();
        onNavigate('home');
        setTimeout(() => {
          if (link.href.startsWith('#')) {
            const element = document.querySelector(link.href);
            element?.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    }
    setIsMobileOpen(false);
    setActiveDropdown(null);
  };

  const handleProjectClick = (e: React.MouseEvent, project: Project) => {
    e.preventDefault();
    if (onOpenProject) {
      onOpenProject(project);
    }
    setActiveDropdown(null);
  };

  // Shared Glass Style for Navbar and Dropdown
  const glassStyle = {
    backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.4)' : 'transparent',
    backdropFilter: isScrolled ? 'blur(10px) saturate(180%)' : 'blur(0px)',
    WebkitBackdropFilter: isScrolled ? 'blur(10px) saturate(180%)' : 'blur(0px)',
  };

  // Dropdown Glass Style (Always Glass)
  const dropdownGlassStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    backdropFilter: 'blur(10px) saturate(180%)',
    WebkitBackdropFilter: 'blur(10px) saturate(180%)',
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none">

        {/* LIQUID BACKGROUND LAYER */}
        <div
          className={`absolute left-1/2 -translate-x-1/2 transition-all duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)] z-0
          ${isScrolled
              ? 'top-5 w-[90%] max-w-6xl h-[70px] rounded-full border border-white/20 shadow-xl shadow-black/5'
              : 'top-6 w-[calc(100%-3rem)] md:w-[calc(100%-6rem)] max-w-[1920px] h-[80px] rounded-2xl border-transparent'
            }`}
          style={glassStyle}
        ></div>

        {/* CONTENT LAYER */}
        <div
          className={`relative z-10 pointer-events-auto flex items-center justify-between transition-all duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)]
          ${isScrolled
              ? 'w-[90%] max-w-6xl px-8 h-[70px] translate-y-5'
              : 'w-[calc(100%-3rem)] md:w-[calc(100%-6rem)] max-w-[1600px] px-0 md:px-0 h-[80px] translate-y-6'
            }`}
        >
          {/* LOGO */}
          <div className="relative z-10 flex-shrink-0 cursor-pointer" onClick={() => onNavigate?.('home')}>
            <Logo color={isScrolled ? 'dark' : 'white'} />
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center justify-end flex-1 pl-8 lg:pl-16">
            <div className="flex items-center gap-6 lg:gap-10">
              {navLinks.map((link) => {
                const isActive = currentView === link.view && link.label !== 'Home';

                return (
                  <div
                    key={link.label}
                    className="relative group"
                    onMouseEnter={() => link.label === 'Projects' && setActiveDropdown('Projects')}
                    onMouseLeave={() => link.label === 'Projects' && setActiveDropdown(null)}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link)}
                      className={`text-[10px] lg:text-[11px] font-medium tracking-[0.15em] uppercase transition-colors duration-500 whitespace-nowrap flex items-center gap-1
                          ${isActive
                          ? 'text-rubicon-orange'
                          : isScrolled
                            ? 'text-rubicon-dark hover:text-rubicon-orange'
                            : 'text-white/100 hover:text-rubicon-orange'
                        }`}
                    >
                      {link.label}
                      {link.label === 'Projects' && <ChevronDown size={10} />}
                    </a>

                    {/* DROPDOWN MENU FOR PROJECTS */}
                    {link.label === 'Projects' && (
                      <div
                        className={`absolute top-full left-1/2 -translate-x-1/2 pt-6 w-72 transition-all duration-300 transform origin-top
                              ${activeDropdown === 'Projects' ? 'opacity-100 scale-y-100 visible' : 'opacity-0 scale-y-95 invisible'}`}
                      >
                        <div
                          className="rounded-lg shadow-2xl overflow-hidden py-2 border border-white/20"
                          style={dropdownGlassStyle}
                        >
                          {projectsData.map((project) => (
                            <a
                              key={project.id}
                              href="#"
                              onClick={(e) => handleProjectClick(e, project)}
                              className="block px-6 py-3 text-[10px] lg:text-[11px] font-sans font-bold uppercase tracking-widest text-rubicon-dark hover:bg-rubicon-orange hover:text-white transition-colors duration-200 border-b border-rubicon-dark/5 last:border-0"
                            >
                              {project.title}
                            </a>
                          ))}
                          <a
                            href="#portfolio"
                            onClick={(e) => handleLinkClick(e, link)}
                            className="block px-6 py-4 text-[10px] lg:text-[11px] font-black uppercase tracking-widest text-center text-black hover:bg-rubicon-orange hover:text-white transition-colors bg-white/10"
                          >
                            View All Projects
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA BUTTON */}
          <div className="hidden md:block flex-shrink-0 pl-6 lg:pl-10">
            <a
              href="#contact"
              className={`px-6 py-3 text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-500 border rounded-sm
                ${isScrolled
                  ? 'bg-rubicon-orange text-white border-rubicon-orange hover:bg-black hover:text-white hover:border-black'
                  : 'bg-white text-rubicon-dark border-white hover:bg-rubicon-orange hover:text-white hover:border-rubicon-orange'
                }`}
            >
              Get in Touch
            </a>
          </div>

          {/* MOBILE TOGGLE */}
          <div className="md:hidden flex-shrink-0">
            <button
              onClick={() => setIsMobileOpen(true)}
              className={`transition-colors duration-500 ${isScrolled ? 'text-rubicon-dark' : 'text-white'}`}
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE FULLSCREEN OVERLAY */}
      <div
        className={`fixed inset-0 bg-rubicon-dark z-[60] transform transition-transform duration-[800ms] cubic-bezier(0.7, 0, 0.2, 1) ${isMobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex flex-col h-full p-8 md:p-12 relative">
          <div className="absolute top-0 right-0 p-20 opacity-5 pointer-events-none select-none">
            <span className="text-[20rem] text-rubicon-orange leading-none font-serif">+</span>
          </div>

          <div className="flex justify-between items-center mb-16 relative z-10">
            <Logo color="white" />
            <button
              onClick={() => setIsMobileOpen(false)}
              className="text-white hover:text-rubicon-orange transition-colors"
            >
              <X size={32} />
            </button>
          </div>

          <div className="flex flex-col space-y-8 relative z-10 pl-4 border-l border-white/10">
            {navLinks.map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className="group flex items-center space-x-4"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <span className="text-rubicon-orange text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">0{idx + 1}</span>
                <span className="text-4xl md:text-5xl font-serif text-white group-hover:text-rubicon-orange transition-colors duration-300">
                  {link.label}
                </span>
              </a>
            ))}
          </div>

          <div className="mt-auto relative z-10">
            <h4 className="text-rubicon-orange uppercase tracking-widest text-xs mb-4">Get Connected</h4>
            <div className="flex flex-col space-y-2 text-white/60 font-serif">
              <a href="mailto:contact@rubiconconstruct.com.au" className="hover:text-white transition-colors">contact@rubiconconstruct.com.au</a>
              <span>07 3267 2400</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};