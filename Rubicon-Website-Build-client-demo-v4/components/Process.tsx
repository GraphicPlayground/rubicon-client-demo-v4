import React from 'react';
import { Compass, PenTool, HardHat } from 'lucide-react';
import { LayoutShell, TEXT_MAX_WIDTH } from './LayoutShell';

export const Process: React.FC = () => {
  const steps = [
    {
      id: "01",
      icon: <Compass className="w-8 h-8 text-rubicon-orange" />,
      title: "Strategy",
      description: "We don't just start building. We analyze your market, your membership, and your business case to ensure the project delivers ROI before a single line is drawn.",
      delay: "delay-0"
    },
    {
      id: "02",
      icon: <PenTool className="w-8 h-8 text-rubicon-orange" />,
      title: "Design",
      description: "Our award-winning architects craft environments that align with your brand identity. We balance aesthetics with operational efficiency.",
      delay: "delay-200"
    },
    {
      id: "03",
      icon: <HardHat className="w-8 h-8 text-rubicon-orange" />,
      title: "Construct",
      description: "Precision execution. We manage the entire build process, minimizing disruption to your operations and delivering on time, every time.",
      delay: "delay-400"
    }
  ];

  return (
    <section id="process" className="py-24 bg-rubicon-light relative overflow-hidden">
      <LayoutShell>

        <div className={`mb-16 ${TEXT_MAX_WIDTH}`}>
          <h4 className="text-rubicon-orange font-bold uppercase tracking-widest text-sm mb-4">Our Methodology</h4>
          <h2 className="font-serif text-4xl md:text-5xl text-rubicon-dark mb-6">
            The Rubicon <br /><span className="italic opacity-60">Standard</span>
          </h2>
          <p className="text-rubicon-dark/70 leading-relaxed">
            A seamless, integrated approach that eliminates the gap between architectural vision and construction reality.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line (Desktop) - Fixed Z-Index */}
          <div className="hidden md:block absolute top-16 left-0 w-full h-[1px] bg-rubicon-dark/10 -z-0"></div>

          {steps.map((step) => (
            <div key={step.id} className={`relative z-10 group animate-fade-in-up ${step.delay} opacity-0 fill-mode-forwards`}>
              <div className="bg-rubicon-light pr-4 pb-8 border-l border-rubicon-dark/10 pl-6 md:border-l-0 md:pl-0 md:border-t-0">
                <div className="w-16 h-16 bg-white shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-700 ease-out border border-rubicon-dark/5">
                  {step.icon}
                </div>

                <span className="block text-6xl text-rubicon-dark/5 font-serif absolute top-0 right-0 md:right-auto md:left-20 -z-10 select-none transition-colors duration-500 group-hover:text-rubicon-dark/10">
                  {step.id}
                </span>

                <h3 className="text-2xl font-serif text-rubicon-dark mb-4 group-hover:text-rubicon-orange transition-colors duration-500">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-rubicon-dark/60">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </LayoutShell>
    </section>
  );
};