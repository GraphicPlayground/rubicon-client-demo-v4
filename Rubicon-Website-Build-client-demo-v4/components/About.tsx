import React, { useEffect } from 'react';
import { Team } from './Team';
import { History, Award, Users } from 'lucide-react';
import { LayoutShell } from './LayoutShell';

export const About: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="relative bg-rubicon-dark overflow-hidden">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-rubicon-dark via-rubicon-dark/95 to-black/60"></div>

        {/* Content */}
        <LayoutShell className="pt-32 md:pt-40 pb-16 md:pb-24">
          <div className="max-w-4xl">
            <h4 className="text-rubicon-orange font-black uppercase tracking-[0.2em] text-sm mb-4 animate-fade-in-up">
              What Drives Us
            </h4>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight tracking-[-0.02em] mb-8 md:mb-10 animate-fade-in-delayed">
              <span className="block">Designing Relevance</span>
              <span className="block italic opacity-60 mt-3">
                Delivering Success
              </span>
            </h1>

            <p className="text-base md:text-lg text-white/75 font-light leading-relaxed max-w-2xl animate-fade-in-delayed" style={{ animationDelay: '0.4s' }}>
              Rubicon Design <span className="text-rubicon-orange">+</span> Construct is more than a construction company. We partner with our clients as strategists, designers, and advisors committed to ensuring every project achieves clarity, relevance, and long term success.
            </p>
          </div>
        </LayoutShell>
      </section>

      {/* Story Section */}
      <section className="bg-gray-50 text-black py-32">
        <LayoutShell>
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

            <div className="lg:w-1/2 sticky top-32">
              <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl text-black leading-[1.1] tracking-[-0.02em] mb-6 md:mb-8 animate-fade-in-delayed">
                Our Story<br /><span className="italic opacity-60">Rubicon.</span>
              </h3>
              <div className="w-full h-[1.5px] bg-rubicon-orange mb-8"></div>
              <p className="text-gray-600 text-lg font-light leading-relaxed mb-8">
                Founded on the principles of integrity and innovation, Rubicon has grown from a boutique builder into a premier design and construct firm serving the club and hospitality industry across Australia.
              </p>
              <p className="text-gray-600 text-lg font-light leading-relaxed">
                We believe that every venue has a story to tell. Our mission is to help you tell yours through intelligent design and flawless execution. Our passion lies in creating captivating and inspiring environments.
              </p>
            </div>

            <div className="lg:w-1/2 space-y-12">
              <div className="flex gap-6 group">
                <div className="w-16 h-16 border border-white/10 flex items-center justify-center flex-shrink-0 bg-rubicon-orange border-rubicon-orange">
                  <History className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-sm mb-3">Our Origins</h4>
                  <p className="text-gray-600 leading-relaxed">
                    We began with a clear intention: to bridge the gap between vision and execution. Rubicon was created to offer one point of clarity, accountability, and guidance for clients navigating complex projects.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-16 h-16 border border-white/10 flex items-center justify-center flex-shrink-0 bg-rubicon-orange border-rubicon-orange">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-sm mb-3">Our Culture</h4>
                  <p className="text-gray-600 leading-relaxed">
                    Rubicon’s culture is shaped by people who care deeply about the spaces we create and the partners we serve. Together, we bring the experience, discipline, and vision needed to deliver exceptional environments.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-16 h-16 border border-white/10 flex items-center justify-center flex-shrink-0 bg-rubicon-orange border-rubicon-orange">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-widest text-sm mb-3">Our Promise</h4>
                  <p className="text-gray-600 leading-relaxed">
                    We promise to be the partner you rely on for clear guidance and disciplined execution. We love to create environments that captivate and inspire, and we work with you to transform club visions into profitable, sustainable realities built for long term success.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </LayoutShell>
      </section>

      {/* Team Section Integration */}
      <div className="bg-gray-50">
        <Team />
      </div>

    </div>
  );
};
