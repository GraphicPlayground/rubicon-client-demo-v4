import React, { useEffect, useRef, useState } from 'react';
import { Infinity as InfinityIcon } from 'lucide-react';
import { RUBICON_PLUS_URL } from '../data/mockData';

interface StatProps {
  number: number | string;
  label: string;
  subLabel: string;
  phase: string;
  delay: number;
  inView: boolean;
  isInfinity?: boolean;
}

const PlusIcon: React.FC = () => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="mx-2 md:mx-4 flex items-center justify-center">
        <span className="text-3xl md:text-4xl text-rubicon-orange font-serif">+</span>
      </div>
    );
  }

  return (
    <div className="mx-2 md:mx-4 flex items-center justify-center">
      <img
        src={RUBICON_PLUS_URL}
        alt="+"
        className="w-6 h-6 md:w-8 md:h-8 object-contain"
        onError={() => setHasError(true)}
      />
    </div>
  );
};

const StatItem: React.FC<StatProps> = ({ number, label, subLabel, phase, delay, inView, isInfinity }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView && typeof number === 'number') {
      let start = 0;
      const end = number;
      const duration = 2000;
      const incrementTime = 20;
      const step = end / (duration / incrementTime);

      const timer = setInterval(() => {
        start += step;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, incrementTime);
      return () => clearInterval(timer);
    }
  }, [inView, number]);

  return (
    <div
      className={`flex flex-col items-center transition-all duration-1000 transform ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <span className="text-rubicon-orange text-sm md:text-base font-bold uppercase tracking-widest mb-6">
        {phase}
      </span>

      <div className="flex items-center mb-6">
        <div className="flex flex-col items-center">
          {isInfinity ? (
            <InfinityIcon className="text-rubicon-dark w-16 h-16 md:w-20 md:h-20 mb-2" />
          ) : (
            <span className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-rubicon-dark leading-none">
              {typeof number === 'number' ? count : number}%
            </span>
          )}
        </div>
      </div>

      <h3 className="text-xl md:text-2xl font-bold uppercase tracking-widest text-rubicon-dark mb-4 text-center">
        {label}
      </h3>

      <p className="text-rubicon-dark/70 text-base max-w-[250px] text-center leading-relaxed">
        {subLabel}
      </p>
    </div>
  );
};

export const ValueProp: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="strategy" className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">

        {/* Header Section */}
        <div className="flex flex-col items-start mb-24 max-w-6xl mx-auto">
          <h2 className="text-[8rem] md:text-[12rem] font-serif font-bold text-rubicon-dark leading-[0.8] tracking-tighter mb-8">
            80%
          </h2>
          <div className="flex flex-col md:flex-row items-end w-full border-t border-rubicon-orange pt-8">
            <h3 className="text-4xl md:text-6xl font-normal text-rubicon-dark font-sans tracking-tight">
              delivered <br />
              <span className="text-rubicon-dark/60 font-light">before we build</span>
            </h3>
            <div className="mt-8 md:mt-0 md:ml-auto max-w-lg">
              <p className="text-rubicon-dark/70 text-lg leading-relaxed text-right md:text-left">
                We define the vision, analyze market potential, and develop a comprehensive roadmap to maximize ROI and ensure project success from the outset.
              </p>
            </div>
          </div>
        </div>

        {/* Infographic Line */}
        <div ref={ref} className="relative mt-20">
          <div className="flex flex-col md:flex-row items-center justify-between w-full gap-12 md:gap-0">

            <StatItem
              number={50}
              label="Strategy"
              subLabel="Vision definition, market analysis, and ROI roadmap."
              phase="PHASE 1"
              delay={0}
              inView={inView}
            />

            <PlusIcon />

            <StatItem
              number={30}
              label="Design"
              subLabel="Award-winning environments aligned with brand identity."
              phase="PHASE 2"
              delay={200}
              inView={inView}
            />

            <PlusIcon />

            <StatItem
              number={20}
              label="Construct"
              subLabel="Precision execution, delivering on time and budget."
              phase="PHASE 3"
              delay={400}
              inView={inView}
            />

            <PlusIcon />

            <StatItem
              number="∞"
              label="Partnership"
              subLabel="Ongoing support, maintenance, and strategic advice."
              phase="PHASE 4"
              isInfinity
              delay={600}
              inView={inView}
            />

          </div>
        </div>
      </div>
    </section>
  );
};