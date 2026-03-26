import React, { useState, useEffect } from 'react';
import { heroSlides } from '../data/mockData';
import { ViewName } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface HeroProps {
  onNavigate?: (view: ViewName) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [ref, isInView] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.1 });

  // Slideshow Logic - 4 seconds interval
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000); // 4 seconds

    return () => clearInterval(timer);
  }, []);

  const handleNavClick = (e: React.MouseEvent, view: ViewName, hash: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(view);
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-rubicon-dark">

      {/* 
        KEN BURNS SLIDESHOW 
      */}
      <div className="absolute inset-0 z-0">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 bg-cover bg-bottom transition-opacity duration-[1200ms] ease-in-out
              ${index === currentSlide ? 'opacity-100' : 'opacity-0'}
            `}
            style={{
              backgroundImage: `url("${slide.url}")`
            }}
          >
            {/* The Ken Burns Effect Layer */}
            <div
              className={`absolute inset-0 w-full h-full transition-transform duration-[8000ms] ease-linear
                ${index === currentSlide ? 'scale-110' : 'scale-100'}
              `}
              style={{
                backgroundImage: `url("${slide.url}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center bottom'
              }}
            />
          </div>
        ))}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-black/30"></div>
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-rubicon-dark/60 via-transparent to-black/20"></div>

      {/* Floating Plus Symbol */}
      <div className="absolute top-[8%] right-[8%] z-10 text-rubicon-orange opacity-30 animate-float pointer-events-none select-none mix-blend-lighten">
        <span className="text-[15rem] md:text-[25rem] font-light leading-none">+</span>
      </div>

      {/* Editorial Content */}
      <div className="relative z-20 container mx-auto px-12 md:px-20 lg:px-24 2xl:px-8 flex flex-col justify-center items-start h-full pt-32 md:pt-40 2xl:pt-60">
        <div ref={ref} className={`${isInView ? 'animate-fade-in-up' : 'opacity-0'} w-full max-w-6xl flex flex-col items-start`}>

          {/* Main Headline - Left Aligned */}
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] 2xl:text-[6.5rem] text-white mb-4 leading-[0.9] tracking-[-0.03em] drop-shadow-2xl text-left">
            Be <br />
            <span className="italic relative font-light">
              Exceptional
            </span>
          </h1>

          {/* Subtext Container - Left Aligned */}
          <div className="flex flex-col gap-5 items-start mt-4 w-full max-w-xl md:max-w-xl lg:max-w-[40rem] 2xl:max-w-[48rem]">

            {/* Body Text - Left Aligned */}
            <p className="font-sans text-lg md:text-xl lg:text-xl 2xl:text-2xl text-white leading-relaxed tracking-[.05`em] drop-shadow-2xl text-left">
              We love to create environments that captivate & inspire.
              Transforming club visions into profitable, sustainable realities.
            </p>

            {/* STRATEGY LINE - Full Width with Centered Text */}
            <div className="flex items-center gap-4 my-2 w-full max-w-xl md:max-w-xl lg:max-w-[38rem] 2xl:max-w-[45rem]">
              {/* Left Hairline - Flexible */}
              <div className="h-[1px] bg-rubicon-orange flex-1"></div>

              <h2 className="text-white font-sans font-semibold tracking-[0.25em] text-[11px] md:text-sm uppercase drop-shadow-lg leading-relaxed flex flex-wrap gap-x-4 items-center whitespace-nowrap">
                Strategy <span className="text-rubicon-orange text-[1.4em]">+</span> Design <span className="text-rubicon-orange text-[1.4em]">+</span> Construct
              </h2>

              {/* Right Hairline - Flexible */}
              <div className="h-[1px] bg-rubicon-orange flex-1 opacity-100"></div>
            </div>

            {/* CTA Buttons - Center Aligned below the Strategy Line */}
            <div className="w-full flex w-full max-w-xl md:max-w-xl lg:max-w-[38rem] 2xl:max-w-[45rem] justify-center">
              <div className="flex flex-col md:flex-row gap-8">

                {/* BUTTON 1: Our Projects (White -> Orange) */}
                <a
                  href="#portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.querySelector('#portfolio');
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-500 border rounded-sm flex items-center justify-center bg-white border-white text-rubicon-dark hover:bg-rubicon-orange hover:text-white hover:border-rubicon-orange"
                >
                  Our Projects
                </a>

                {/* BUTTON 2: Our Approach (Matches Navbar Button) */}
                <a
                  href="#strategy"
                  onClick={(e) => handleNavClick(e, 'strategy', '#strategy')}
                  className="px-6 py-3 text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-500 border rounded-sm flex items-center justify-center bg-white/30 bg-blur-10px text-white border-white/50 backdrop-blur-10px hover:bg-rubicon-orange hover:text-white"
                >
                  Our Approach
                </a>

              </div>
            </div>

          </div>
        </div>

        {/* Scroll Indicator - Increased Brightness */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-30 opacity-80">
          <a
            href="#partners"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector('#partners');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col items-center gap-0.5 group cursor-pointer p-2 pb-0"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-white font-bold drop-shadow-md group-hover:text-rubicon-orange transition-colors duration-300">Scroll</span>
            <div className="w-[1px] h-8 md:h-12 bg-white/20 relative overflow-hidden group-hover:bg-white/40 transition-colors rounded-full">
              <div className="absolute top-0 left-0 w-full h-full bg-rubicon-orange shadow-[0_0_10px_#FF6B00] animate-[slideDown_1.5s_infinite]"></div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};