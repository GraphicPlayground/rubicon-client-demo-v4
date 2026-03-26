import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Partners } from './components/Partners';
import { Stakes } from './components/Stakes';
import { ValueProp } from './components/ValueProp';
import { ValuePropHome } from './components/ValuePropHome';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { Strategy } from './components/Strategy';
import { Design } from './components/Design';
import { Construct } from './components/Construct';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { ContactPage } from './components/ContactPage';
import { Project, ViewName } from './types';

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentView, setCurrentView] = useState<ViewName>('home');

  // Handle browser back button
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state && event.state.view) {
        setCurrentView(event.state.view);
      } else {
        setCurrentView('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (view: ViewName) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
    // Update URL without reload
    const url = view === 'home' ? '/' : `/${view}`;
    window.history.pushState({ view }, '', url);
  };

  const handleOpenProject = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
  };

  /**
   * RENDER LOGIC
   * We conditionally render content based on currentView.
   */
  const renderContent = () => {
    switch (currentView) {
      case 'strategy':
        return <Strategy onNavigate={handleNavigate} />;
      case 'design':
        return <Design />;
      case 'construct':
        return <Construct />;
      case 'projects':
        return <Projects onProjectClick={handleOpenProject} />;
      case 'about':
        return <About />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return (
          <>
            <Hero onNavigate={handleNavigate} />
            <Partners />
            <Stakes />
            <ValuePropHome onNavigate={handleNavigate} />
            <Portfolio onProjectClick={handleOpenProject} onNavigate={handleNavigate} />

            <Contact />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        onNavigate={handleNavigate}
        onOpenProject={handleOpenProject}
        currentView={currentView}
      />

      <main>
        {renderContent()}
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* 
        PROJECT DETAIL MODAL 
        Condition rendering manages the mounting/unmounting animation lifecycle 
      */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={handleCloseProject}
      />
    </div>
  );
};

export default App;