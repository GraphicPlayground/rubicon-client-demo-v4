import React, { useEffect } from 'react';
import { PenTool, Layout, Lightbulb, Ruler, ArrowRight } from 'lucide-react';
import { LayoutShell } from './LayoutShell';

export const Design: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const phases = [
    {
      id: "01",
      sub: "Bringing Bold Ideas to Life",
      title: "Phase 1: Strategy + Vision",
      text: "This first step allows us to get aligned with your vision and project goals. It’s a chance for you to share your ideas and for us to listen. By understanding your requirements, we can provide the most effective solutions, tailored to your unique needs.",
      img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop", // Warm exterior sunset
      alt: "Strategy and Vision"
    },
    {
      id: "02",
      sub: "Vision. Strategy. Execution.",
      title: "Phase 2: Project Planning",
      text: "Once we understand your goals, our experienced team will devise a comprehensive project plan. This includes conceptual design, cost estimates, and timelines. The benefit of this stage is transparency – you’ll know exactly what to expect in terms of cost, time, and final outcome.",
      img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop", // Architecture/Planning
      alt: "Project Planning"
    },
    {
      id: "03",
      sub: "Beyond the Blueprint",
      title: "Phase 3: Construction + Delivery",
      text: "With the planning done, it’s time to turn your vision into reality. Our team takes care of everything, from obtaining necessary permits to overseeing construction, ensuring quality and efficiency. The benefit here is peace of mind – you can relax knowing that your project is in expert hands, and focus on the excitement of seeing your project come to life.",
      img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2000&auto=format&fit=crop", // Construction/Night
      alt: "Construction and Delivery"
    }
  ];

  return (
    <div className="bg-white min-h-screen pt-32 pb-24">
      {/* Header */}
      <LayoutShell className="mb-24">
        <div className="max-w-4xl">
          {/* UI Label: Font-Black + Tracking [0.2em] */}
          <h4 className="text-rubicon-orange font-black uppercase tracking-[0.2em] text-[10px] md:text-xs mb-6 animate-fade-in-up">
            Our Approach
          </h4>

          {/* H1: Text-7xl + Leading Tight */}
          <h1 className="font-serif text-5xl md:text-7xl text-rubicon-dark leading-[0.95] tracking-[-0.02em] mb-8 animate-fade-in-delayed">
            Form follows <br />
            <span className="italic opacity-60">Profitability.</span>
          </h1>

          {/* Intro Body: Text-XL + Font-Light */}
          <p className="text-lg md:text-xl text-rubicon-dark/80 font-light leading-relaxed max-w-2xl animate-fade-in-delayed" style={{ animationDelay: '0.4s' }}>
            Good design isn't just about how it looks; it's about how it performs. We create award-winning environments that drive member retention, increase dwell time, and maximize spend per head.
          </p>
        </div>
      </LayoutShell>

      {/* Feature Image / Split Section */}
      <section className="bg-rubicon-dark text-white py-32">
        <LayoutShell>
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

            <div className="lg:w-1/2 order-2 lg:order-1">
              {/* H2: Text-5xl */}
              <h3 className="font-serif text-4xl md:text-5xl mb-8 leading-[1.1]">
                Designing for the <br /><span className="italic opacity-60">Human Experience.</span>
              </h3>

              {/* Body: Font-Light + Text-LG */}
              <div className="space-y-6 text-white/80 text-base md:text-lg font-light leading-relaxed">
                <p>
                  Clubs and hospitality venues are emotional spaces. The lighting, the acoustics, the flow of the floorplan—all subtly influence how a patron feels and behaves.
                </p>
                <p>
                  Our design team specializes in hospitality psychology. We know how to create zones that feel intimate for small groups yet vibrant for large crowds. We manipulate space to guide the customer journey from entry to point-of-sale.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-12 mt-16">
                <div>
                  {/* Numbers: Heavy/Bold */}
                  <span className="block text-6xl md:text-7xl font-serif text-rubicon-orange mb-4 leading-none">30+</span>
                  {/* Label: Font-Black */}
                  <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-white/50">
                    Design Awards
                  </span>
                </div>
                <div>
                  <span className="block text-6xl md:text-7xl font-serif text-rubicon-orange mb-4 leading-none">100%</span>
                  <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-white/50">
                    Bespoke Interiors
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 order-1 lg:order-2">
              <div className="aspect-[4/5] relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop"
                  alt="Interior Design Detail"
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rubicon-dark via-transparent to-transparent"></div>
              </div>
            </div>

          </div>
        </LayoutShell>
      </section>

      {/* STICKY STACK PHASES */}
      <div className="bg-white">
        {phases.map((phase, index) => (
          <div
            key={phase.id}
            className="sticky top-0 md:top-24 min-h-screen md:h-screen bg-white border-t border-gray-100 flex items-center shadow-2xl"
            style={{ zIndex: index + 10 }}
          >
            <LayoutShell className="h-full">
              <div className="flex flex-col lg:flex-row items-center h-full gap-12 lg:gap-24 py-12 md:py-0">

                {/* Text Side */}
                <div className="lg:w-1/2 flex flex-col justify-center">
                  <h4 className="text-rubicon-orange font-black uppercase tracking-[0.2em] text-[10px] md:text-xs mb-6">
                    {phase.sub}
                  </h4>
                  <h2 className="font-serif text-4xl md:text-6xl text-rubicon-dark mb-8 leading-tight">
                    {phase.title}
                  </h2>
                  <p className="text-lg md:text-xl text-rubicon-dark/70 font-light leading-relaxed max-w-xl">
                    {phase.text}
                  </p>
                  {index === 2 && (
                    <div className="mt-12">
                      <a href="#contact" className="inline-flex items-center justify-center px-10 py-4 border border-rubicon-dark text-rubicon-dark uppercase tracking-[0.2em] text-xs font-bold hover:bg-rubicon-dark hover:text-white transition-all duration-300 rounded-full">
                        Contact
                      </a>
                    </div>
                  )}
                </div>

                {/* Image Side */}
                <div className="lg:w-1/2 w-full h-[400px] lg:h-[600px] relative overflow-hidden shadow-2xl">
                  <img
                    src={phase.img}
                    alt={phase.alt}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-[2000ms]"
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>

              </div>
            </LayoutShell>
          </div>
        ))}
      </div>

      {/* Final CTA */}
      <section className="bg-rubicon-light py-24 text-rubicon-dark text-center border-t border-gray-200 relative z-40">
        <LayoutShell>
          <p className="font-black uppercase tracking-[0.2em] text-[10px] md:text-xs text-rubicon-orange mb-6">Next Step</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-10">From Paper to Pavement</h2>
          <a href="#construct" className="inline-block px-12 py-5 bg-rubicon-dark text-white hover:bg-rubicon-orange transition-all duration-300 font-black uppercase tracking-[0.2em] text-[10px] md:text-xs rounded-sm">
            Explore Construction
          </a>
        </LayoutShell>
      </section>
    </div>
  );
};