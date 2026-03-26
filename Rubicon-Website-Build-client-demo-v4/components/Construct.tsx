import React, { useEffect } from 'react';
import { HardHat, ClipboardCheck, Clock, ShieldCheck, Hammer } from 'lucide-react';
import { LayoutShell } from './LayoutShell';

export const Construct: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const buildSteps = [
    {
      phase: "Phase 01",
      title: "Site Establishment",
      text: "Safety parameters are set. Site offices established. The physical transformation begins with minimal disruption to surrounding operations."
    },
    {
      phase: "Phase 02",
      title: "Structural Works",
      text: "The heavy lifting. Demolition, framing, and structural modifications. We execute this rapidly to ensure the 'messy' phase is concise."
    },
    {
      phase: "Phase 03",
      title: "Fitout & Finishes",
      text: "Where the vision comes alive. Joinery installation, lighting, flooring, and the tactile details that define the member experience."
    },
    {
      phase: "Phase 04",
      title: "Commissioning",
      text: "Testing every system. From AV to HVAC, we ensure the venue is operationally perfect before the keys are handed over."
    }
  ];

  return (
    <div className="bg-white min-h-screen pt-32 pb-24">
      {/* Header */}
      <LayoutShell className="mb-24">
        <div className="max-w-4xl">
          {/* UI Label */}
          <h4 className="text-rubicon-orange font-black uppercase tracking-[0.2em] text-[10px] md:text-xs mb-6 animate-fade-in-up">
            The Build
          </h4>

          {/* H1 */}
          <h1 className="font-serif text-5xl md:text-7xl text-rubicon-dark leading-[0.95] tracking-[-0.02em] mb-8 animate-fade-in-delayed">
            Precision in <br />
            <span className="italic opacity-60">Execution.</span>
          </h1>

          {/* Intro Body */}
          <p className="text-lg md:text-xl text-rubicon-dark/80 font-light leading-relaxed max-w-2xl animate-fade-in-delayed" style={{ animationDelay: '0.4s' }}>
            We don't just manage subcontractors; we manage risk. Our construction teams are led by site managers who understand that in hospitality, time is literally money.
          </p>
        </div>
      </LayoutShell>

      {/* Feature Image / Split Section */}
      <section className="bg-rubicon-dark text-white py-32">
        <LayoutShell>
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

            <div className="lg:w-1/2">
              <div className="aspect-square relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop"
                  alt="Construction Site Detail"
                  className="w-full h-full object-cover grayscale opacity-80 group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                />
                <div className="absolute inset-0 bg-rubicon-orange/10 mix-blend-overlay"></div>

                {/* Floating Badge */}
                <div className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 p-6 max-w-[200px]">
                  <ShieldCheck className="w-8 h-8 text-rubicon-orange mb-4" />
                  <p className="text-xs font-bold uppercase tracking-widest text-white mb-2">Safety First</p>
                  <p className="text-[10px] text-white/70 leading-relaxed">ISO 45001 Accredited Safety Management Systems.</p>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <h3 className="font-serif text-4xl md:text-5xl mb-8 leading-[1.1]">
                Building without <br /><span className="italic opacity-60">Business Interruption.</span>
              </h3>

              <div className="space-y-6 text-white/80 text-base md:text-lg font-light leading-relaxed">
                <p>
                  The biggest fear for any club manager is downtime. We specialize in live environment construction, staging works to ensure your gaming floor, bistro, or bar remains operational while we build.
                </p>
                <p>
                  Our sites are clean, disciplined, and secure. We treat your venue with the same respect as a 5-star hotel, because during the build, it's our brand on the line too.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 mt-16 border-t border-white/10 pt-12">
                <div className="flex gap-4">
                  <Clock className="w-8 h-8 text-rubicon-orange flex-shrink-0" />
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs mb-2">On Time</h4>
                    <p className="text-sm text-white/60">Strict critical path management ensures handover dates are met.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <ClipboardCheck className="w-8 h-8 text-rubicon-orange flex-shrink-0" />
                  <div>
                    <h4 className="font-bold uppercase tracking-widest text-xs mb-2">On Budget</h4>
                    <p className="text-sm text-white/60">Transparent contract administration with no hidden variations.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </LayoutShell>
      </section>

      {/* Timeline Grid */}
      <LayoutShell className="py-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <h4 className="text-rubicon-orange font-black uppercase tracking-[0.2em] text-[10px] md:text-xs mb-4">Methodology</h4>
            <h2 className="font-serif text-4xl md:text-5xl text-rubicon-dark">The Critical Path</h2>
          </div>
          <Hammer className="w-12 h-12 text-rubicon-dark/10 hidden md:block" />
        </div>

        <div className="space-y-0">
          {buildSteps.map((step, idx) => (
            <div key={idx} className="group relative border-l border-rubicon-dark/20 pl-8 pb-16 last:pb-0 last:border-l-0">
              {/* Timeline Dot */}
              <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-rubicon-dark group-hover:bg-rubicon-orange transition-colors duration-300"></div>

              <div className="grid md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-2">
                  <span className="text-rubicon-dark/30 font-serif text-xl italic group-hover:text-rubicon-orange transition-colors duration-300">
                    {step.phase}
                  </span>
                </div>
                <div className="md:col-span-3">
                  <h3 className="font-serif text-2xl text-rubicon-dark">{step.title}</h3>
                </div>
                <div className="md:col-span-6">
                  <p className="text-rubicon-dark/70 font-light leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </LayoutShell>

      {/* Final CTA */}
      <section className="bg-rubicon-light py-24 text-rubicon-dark text-center">
        <LayoutShell>
          <h2 className="font-serif text-4xl md:text-5xl mb-8">Ready to break ground?</h2>
          <p className="text-lg text-rubicon-dark/60 mb-10 max-w-xl mx-auto">
            From concept to completion, we are your single point of accountability.
          </p>
          <a href="#contact" className="inline-block px-12 py-5 bg-rubicon-dark text-white hover:bg-rubicon-orange transition-all duration-300 font-black uppercase tracking-[0.2em] text-[10px] md:text-xs rounded-sm">
            Get a Quote
          </a>
        </LayoutShell>
      </section>
    </div>
  );
};