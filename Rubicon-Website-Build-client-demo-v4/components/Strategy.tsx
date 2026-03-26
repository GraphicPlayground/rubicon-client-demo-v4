import React, { useEffect } from 'react';
import { LayoutShell } from './LayoutShell';
import { ViewName } from '../types';

interface StrategyProps {
  onNavigate?: (view: ViewName) => void;
}

export const Strategy: React.FC<StrategyProps> = ({ onNavigate }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white">

      {/* DARK HERO SECTION */}
      <section className="relative bg-rubicon-dark overflow-hidden">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-rubicon-dark via-rubicon-dark/95 to-black/60"></div>

        {/* Floating Plus Symbol */}
        <div className="absolute top-[10%] right-[8%] text-rubicon-orange opacity-10 saturate-[180%] animate-float pointer-events-none select-none">
          <span className="text-[12rem] md:text-[16rem] font-light leading-none">+</span>
        </div>

        {/* Content */}
        <LayoutShell className="pt-32 md:pt-40 pb-16 md:pb-24">
          <div className="max-w-4xl">
            <h4 className="text-rubicon-orange font-black uppercase tracking-[0.2em] text-sm mb-4 animate-fade-in-up">The Foundation</h4>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] tracking-[-0.02em] mb-6 md:mb-8 animate-fade-in-delayed">
              We build business cases, <br />
              <span className="italic opacity-60">not just buildings.</span>
            </h1>
            <p className="text-base md:text-lg text-white/75 font-light leading-relaxed max-w-2xl animate-fade-in-delayed" style={{ animationDelay: '0.4s' }}>
              Most projects fail not in construction, but in conception. We ensure your vision is backed by data, market reality, and operational feasibility before a single wall is moved.
            </p>
          </div>
        </LayoutShell>
      </section>

      {/* STICKY SCROLL SECTIONS */}

      {/* Phase 1: Strategy + Vision */}
      <section className="sticky top-0 min-h-[50vh] flex items-center bg-white z-10 py-24">
        <LayoutShell>
          <div className="flex flex-col lg:flex-row gap-20 items-center">

            {/* Left: Text */}
            <div className="lg:w-1/2">
              <h4 className="text-rubicon-dark/70 font-sans font-medium text-xs uppercase tracking-[0.3em] mb-4">Bringing Bold Ideas to Life</h4>
              <h2 className="font-serif text-4xl md:text-5xl text-rubicon-dark mb-6">Phase 1: Strategy <span className="text-rubicon-orange">+</span> Vision</h2>
              <p className="text-rubicon-dark/70 text-lg leading-relaxed">
                This first step allows us to get aligned with your vision and project goals. It's a chance for you to share your ideas and for us to listen. By understanding your requirements, we can provide the most effective solutions, tailored to your unique needs.
              </p>
            </div>

            {/* Right: Image */}
            <div className="lg:w-1/2">
              <div className="aspect-[16/9] bg-rubicon-dark relative overflow-hidden group rounded-sm">
                <img
                  src="https://rubiconconstruct.com.au/wp-content/uploads/2025/12/Bribie_timelapse.webp"
                  alt="Phase 1: Strategy + Vision"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-rubicon-dark/10"></div>
              </div>
            </div>

          </div>
        </LayoutShell>
      </section>

      {/* Phase 2: Project Planning */}
      <section className="sticky top-[-1px] min-h-[50vh] flex items-center bg-rubicon-light z-20 py-24">
        <LayoutShell>
          <div className="flex flex-col lg:flex-row gap-20 items-center">

            {/* Left: Text */}
            <div className="lg:w-1/2">
              <h4 className="text-rubicon-dark/70 font-sans font-medium text-xs uppercase tracking-[0.3em] mb-4">Vision. Strategy. Execution.</h4>
              <h2 className="font-serif text-4xl md:text-5xl text-rubicon-dark mb-6">Phase 2: Project Planning</h2>
              <p className="text-rubicon-dark/70 text-lg leading-relaxed">
                Once we understand your goals, our experienced team will devise a comprehensive project plan. This includes conceptual design, cost estimates, and timelines. The benefit of this stage is transparency – you'll know exactly what to expect in terms of cost, time, and final outcome.
              </p>
            </div>

            {/* Right: Image */}
            <div className="lg:w-1/2">
              <div className="aspect-[16/9] bg-rubicon-dark relative overflow-hidden group rounded-sm">
                <img
                  src="https://rubiconconstruct.com.au/wp-content/uploads/2025/12/Project_planning.webp"
                  alt="Phase 2: Project Planning"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-rubicon-dark/10"></div>
              </div>
            </div>

          </div>
        </LayoutShell>
      </section>

      {/* Phase 3: Construction + Delivery */}
      <section className="sticky top-[-1px] min-h-[50vh] flex items-center bg-white z-30 py-24 pb-32">
        <LayoutShell>
          <div className="flex flex-col lg:flex-row gap-20 items-center">

            {/* Left: Text */}
            <div className="lg:w-1/2">
              <h4 className="text-rubicon-dark/70 font-sans font-medium text-xs uppercase tracking-[0.3em] mb-4">Beyond the Blueprint</h4>
              <h2 className="font-serif text-4xl md:text-5xl text-rubicon-dark mb-6">Phase 3: Construction <span className="text-rubicon-orange">+</span> Delivery</h2>
              <p className="text-rubicon-dark/70 text-lg leading-relaxed mb-8">
                With the planning done, it's time to turn your vision into reality. Our team takes care of everything, from obtaining necessary permits to overseeing construction, ensuring quality and efficiency. The benefit here is peace of mind – you can relax knowing that your project is in expert hands, and focus on the excitement of seeing your project come to life.
              </p>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigate) {
                    onNavigate('contact');
                  }
                }}
                className="inline-block px-8 py-4 bg-rubicon-orange text-white border border-rubicon-orange hover:bg-black hover:border-black transition-all duration-500 font-bold uppercase tracking-[0.2em] text-xs rounded-sm cursor-pointer"
              >
                Contact
              </a>
            </div>

            {/* Right: Image */}
            <div className="lg:w-1/2">
              <div className="aspect-[16/9] bg-rubicon-dark relative overflow-hidden group rounded-sm">
                <img
                  src="https://rubiconconstruct.com.au/wp-content/uploads/2025/12/GympieRSL_timelapse_.webp"
                  alt="Phase 3: Construction + Delivery"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-rubicon-dark/10"></div>
              </div>
            </div>

          </div>
        </LayoutShell>
      </section>

    </div>
  );
};