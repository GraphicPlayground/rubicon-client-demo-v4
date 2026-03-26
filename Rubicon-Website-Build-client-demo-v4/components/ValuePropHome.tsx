import React, { useState, useEffect, useRef } from 'react';
import { LayoutShell } from './LayoutShell';
import { ViewName } from '../types';

interface ValuePropHomeProps {
    onNavigate?: (view: ViewName) => void;
}

export const ValuePropHome: React.FC<ValuePropHomeProps> = ({ onNavigate }) => {
    const [isInView, setIsInView] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                // Start animation when entering viewport
                if (entry.isIntersecting) {
                    setIsInView(true);
                } else {
                    // Reset animation when leaving viewport
                    setIsInView(false);
                }
            },
            {
                threshold: 0.2, // Trigger when 20% of component is visible
            }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    const handleNavClick = (e: React.MouseEvent, view: ViewName) => {
        e.preventDefault();
        if (onNavigate) {
            onNavigate(view);
        }
    };

    return (
        <section ref={sectionRef} className="relative h-screen flex items-start overflow-hidden bg-rubicon-dark">
            {/* Background with Ken Burns */}
            <div
                className={`absolute inset-0 w-full h-full bg-cover bg-center ${isInView ? 'animate-ken-burns' : ''}`}
                style={{
                    backgroundImage: "url('https://rubiconconstruct.com.au/wp-content/uploads/2025/11/Rubicon-Bribie-RSL-001-scaled.webp')",
                    transformOrigin: 'center center'
                }}
            />

            {/* Darker Overlay for better readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-rubicon-dark/10 via-black/20 to-black/60" />

            {/* Content - Positioned in Sky Area */}
            <LayoutShell className="pt-16 md:pt-20 lg:pt-24">
                <div className="flex flex-col lg:flex-row items-start gap-16 lg:gap-24">

                    {/* Left Column: Heading */}
                    <div className="lg:w-1/2">
                        <h2 className="font-serif text-white mb-8 leading-[1.1] animate-fade-in-up" style={{ fontSize: 'clamp(2rem, 4vw, 5rem)' }}>
                            <span className="whitespace-nowrap">Where Innovation</span>
                            <br />
                            <span className="italic opacity-60">meets excellence</span>
                        </h2>
                    </div>

                    {/* Right Column: Text and Button */}
                    <div className="lg:w-1/2">
                        <div className="space-y-6 text-white text-lg leading-relaxed font-light">
                            <p className="animate-fade-in-delayed">
                                Mastering the art and science of design and construction, we've streamlined every step to bring your vision to life. With our approach, we don't just build we craft and innovate, ensuring you're in the loop at every turn. Together, we'll transform your dream into a reality that's nothing short of exceptional.
                            </p>
                            <p className="animate-fade-in-delayed" style={{ animationDelay: '0.4s' }}>
                                Let's collaborate to create stunning spaces that not only inspire but also set you apart. As your trusted partner, we ensure that your project will stand out as exceptional.
                            </p>
                        </div>

                        {/* Call to Action Button */}
                        <div className="flex justify-left pt-12 animate-fade-in-delayed" style={{ animationDelay: '0.6s' }}>
                            <a
                                href="#strategy"
                                onClick={(e) => handleNavClick(e, 'strategy')}
                                className="px-6 py-3 text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-500 border rounded-sm flex items-center justify-center bg-white text-black border-black/30 backdrop-blur-md hover:bg-rubicon-orange hover:text-white hover:border-rubicon-orange"
                            >
                                Our Approach
                            </a>
                        </div>
                    </div>

                </div>
            </LayoutShell>

            <style>{`
        @keyframes ken-burns {
          0% { transform: scale(1.1); }
          100% { transform: scale(1.5); }
        }
        .animate-ken-burns {
          animation: ken-burns 10s ease-out forwards;
        }
      `}</style>
        </section>
    );
};
