import React from 'react';
import { stakesImages } from '../data/mockData';
import { LayoutShell } from './LayoutShell';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export const Stakes: React.FC = () => {
  const [ref, isInView] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section className="py-24 bg-rubicon-light overflow-hidden">
      <LayoutShell>
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

          {/* Left Column: Copy */}
          <div ref={ref} className="lg:w-1/2">
            <h2 className={`font-serif text-rubicon-dark mb-8 leading-[1.1] ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ fontSize: 'clamp(1.75rem, 3.5vw, 4.5rem)' }}>
              <span className="whitespace-nowrap">The stakes are high</span>
              <br />
              <span className="italic opacity-60">with your project</span>
            </h2>

            <div className="space-y-6 text-rubicon-dark/80 text-lg leading-relaxed font-light">
              <p className={`${isInView ? 'animate-fade-in-delayed' : 'opacity-0'}`}>
                We understand that the stakes are high with every project. With over three decades of expertise, our passion is transforming our clients' visions into profitable, sustainable realities.
              </p>
              <p className={`${isInView ? 'animate-fade-in-delayed' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
                In the ever-evolving marketplace, the stakes have never been higher. Market relevance is not just a goal, but a lifeline.
              </p>
              <p className={`font-medium text-rubicon-dark ${isInView ? 'animate-fade-in-delayed' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
                Beyond mere design and construction, we prioritise operational efficiency, innovation, and your success.
              </p>
            </div>
          </div>

          {/* Right Column: Single Feature Image */}
          <div className="lg:w-1/2 relative h-[500px] w-full">
            {/* 
              Updated to display a single high-impact image as requested in the design changes.
              Using the first image from the stakesImages array.
            */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl transform transition-transform duration-700 hover:scale-[1.02]">
              <img
                src={stakesImages[0]}
                alt="High Stakes Environment"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Decorative Background Elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-white/50 blur-3xl rounded-full -z-10"></div>
          </div>

        </div>
      </LayoutShell>
    </section>
  );
};