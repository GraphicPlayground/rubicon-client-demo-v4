import React from 'react';
import { teamMembers } from '../data/mockData';
import { LayoutShell } from './LayoutShell';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export const Team: React.FC = () => {
  const [ref, isInView] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="team" className="py-24 bg-white border-t border-gray-100">
      <LayoutShell>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-x-20 gap-y-20">

          {/* Left Column */}
          <div ref={ref} className="flex flex-col">
            <div className="mb-12 md:mb-20">
              <h4 className={`text-rubicon-orange font-bold uppercase tracking-widest text-sm mb-4 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>Leadership</h4>
              <h2 className={`font-serif text-4xl md:text-6xl text-rubicon-dark ${isInView ? 'animate-fade-in-delayed' : 'opacity-0'}`}>
                We've sat in <br /> <span className="italic text-gray-400">your chair.</span>
              </h2>
            </div>

            {teamMembers[0] && (
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden aspect-[4/5] mb-6 grayscale group-hover:grayscale-0 transition-all duration-[800ms] ease-out">
                  <img
                    src={teamMembers[0].imageUrl}
                    alt={teamMembers[0].name}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                  />
                  <div className="absolute bottom-0 left-0 bg-white px-6 py-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="font-serif italic text-rubicon-dark">"{teamMembers[0].quote}"</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-rubicon-dark group-hover:text-rubicon-orange transition-colors duration-500">
                    {teamMembers[0].name}
                  </h3>
                  <p className="text-rubicon-orange uppercase tracking-widest text-xs font-bold mt-2">
                    {teamMembers[0].role}
                  </p>
                  <p className="text-rubicon-dark/60 mt-4 leading-relaxed max-w">
                    {teamMembers[0].bio}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="flex flex-col">
            <div className="mb-12 md:mb-20 md:pt-32">
              <p className={`text-gray-600 text-lg font-light leading-relaxed mb-8 ${isInView ? 'animate-fade-in-delayed' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
                With over 31 years of combined experience, we understand the pressure of board approvals, member expectations, and operational realities.
              </p>
            </div>

            {teamMembers[1] && (
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden aspect-[4/5] mb-6 grayscale group-hover:grayscale-0 transition-all duration-[800ms] ease-out">
                  <img
                    src={teamMembers[1].imageUrl}
                    alt={teamMembers[1].name}
                    className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                  />
                  <div className="absolute bottom-0 left-0 bg-white px-6 py-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="font-serif italic text-rubicon-dark">"{teamMembers[1].quote}"</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-rubicon-dark group-hover:text-rubicon-orange transition-colors duration-500">
                    {teamMembers[1].name}
                  </h3>
                  <p className="text-rubicon-orange uppercase tracking-widest text-xs font-bold mt-2">
                    {teamMembers[1].role}
                  </p>
                  <p className="text-rubicon-dark/60 text-n mt-2 leading-relaxed max-w">
                    {teamMembers[1].bio}
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>

      </LayoutShell>
    </section>
  );
};