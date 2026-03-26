import React, { useState } from 'react';
import { partners } from '../data/mockData';
import { LayoutShell } from './LayoutShell';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface PartnerLogoProps {
  partner: {
    name: string;
    logoUrl?: string;
  };
}

const PartnerLogo: React.FC<PartnerLogoProps> = ({ partner }) => {
  const [hasError, setHasError] = useState(false);

  if (!partner.logoUrl || partner.logoUrl === "" || hasError) {
    return (
      <span className="text-xl md:text-2xl font-serif text-rubicon-dark font-bold whitespace-nowrap">
        {partner.name}
      </span>
    );
  }

  return (
    <img
      src={partner.logoUrl}
      alt={partner.name}
      className="h-10 md:h-14 w-auto object-contain grayscale"
      onError={() => setHasError(true)}
    />
  );
};

export const Partners: React.FC = () => {
  const [ref, isInView] = useIntersectionObserver<HTMLParagraphElement>({ threshold: 0.5 });

  return (
    <section id="partners" className="bg-white border-b border-gray-100 py-12 relative overflow-hidden">
      <LayoutShell className="mb-12 text-center">
        <p ref={ref} className={`text-rubicon-dark/50 text-[14px] font-bold uppercase tracking-[0.2em] ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>Proud Working Partners</p>
      </LayoutShell>

      {/* Gradient Masks for Fade Effect */}
      <div className="absolute inset-y-0 left-0 w-32 md:w-64 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-32 md:w-64 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

      {/* Infinite Marquee Container */}
      <div className="flex animate-marquee w-max">
        {[...Array(3)].map((_, setIndex) => (
          <div key={`set-${setIndex}`} className="flex items-center gap-16 md:gap-24 px-8 md:px-12">
            {partners.map((partner, idx) => (
              <div key={`partner-${setIndex}-${idx}`} className="flex-shrink-0 opacity-90">
                <PartnerLogo partner={partner} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};