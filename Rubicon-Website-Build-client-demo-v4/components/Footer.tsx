import React from 'react';
import { Logo } from './Logo';
import { Instagram } from 'lucide-react';
import { LayoutShell } from './LayoutShell';
import { ViewName } from '../types';

interface FooterProps {
  onNavigate?: (view: ViewName) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent, view: ViewName) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(view);
      window.scrollTo(0, 0);
    }
  };

  return (
    <footer className="bg-rubicon-dark text-white pt-12 pb-10 border-t border-white/10">
      <LayoutShell>
        {/* Top band */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-16 xl:gap-24">
          {/* Brand column with logo + tagline + bar at bottom */}
          <div className="flex flex-col max-w-md h-full pt-4">
            <div>
              <Logo color="white" className="mb-10" />

              <p className="text-white/80 text-lg md:text-xl font-serif">
                Be <span className="italic">Exceptional</span>
              </p>
              <p className="text-white/60 text-sm md:text-base mt-3 leading-relaxed">
                Creating environments that captivate and inspire.
              </p>
            </div>

            {/* Strategy / Design / Construct strip pinned toward bottom on desktop */}
            <div className="mt-8 md:mt-auto pt-6">
              <div className="flex items-center gap-3 w-full">
                <div className="flex-1 h-px bg-rubicon-orange" />
                <p className="text-white/70 text-[11px] uppercase tracking-[0.18em] whitespace-nowrap text-center">
                  Strategy <span className="text-rubicon-orange">+</span> Design{' '}
                  <span className="text-rubicon-orange">+</span> Construct
                </p>
                <div className="flex-1 h-px bg-rubicon-orange" />
              </div>
            </div>
          </div>

          {/* Mid band */}
          <div className="flex-1 grid gap-10 md:gap-12 xl:gap-16 md:grid-cols-2 lg:grid-cols-3 text-sm md:text-[15px] leading-relaxed">
            {/* Navigation + Instagram */}
            <div className="flex flex-col md:mt-6 lg:mt-8">
              <ul className="space-y-2.5 text-white/70">
                <li>
                  <a
                    href="#home"
                    onClick={(e) => handleNavClick(e, 'home')}
                    className="hover:text-rubicon-orange transition-colors cursor-pointer"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#strategy"
                    onClick={(e) => handleNavClick(e, 'strategy')}
                    className="hover:text-rubicon-orange transition-colors cursor-pointer"
                  >
                    Approach
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    onClick={(e) => handleNavClick(e, 'projects')}
                    className="hover:text-rubicon-orange transition-colors cursor-pointer"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => handleNavClick(e, 'about')}
                    className="hover:text-rubicon-orange transition-colors cursor-pointer"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, 'contact')}
                    className="hover:text-rubicon-orange transition-colors cursor-pointer"
                  >
                    Contact
                  </a>
                </li>
              </ul>
              <div className="mt-6">
                <a
                  href="https://www.instagram.com/rubicondesign"
                  className="inline-flex w-11 h-11 border border-white/25 items-center justify-center rounded-full hover:bg-rubicon-orange hover:border-rubicon-orange transition-all duration-300 text-white"
                  aria-label="Rubicon Instagram"
                >
                  <Instagram size={18} />
                </a>
              </div>
            </div>

            {/* Brisbane office */}
            <div>
              <h3 className="text-white/80 text-xs font-semibold uppercase tracking-[0.22em] mb-4">
                Brisbane office
              </h3>
              <p className="text-white/60">
                1110 Kingsford Smith Drive,
                <br />
                Eagle Farm QLD 4009
              </p>
              <p className="text-white/60 mt-3">
                PO Box 1316 Eagle Farm QLD 4009
              </p>
              <p className="text-white/60 mt-3">
                P: <a href="tel:+61732672400" className="hover:text-rubicon-orange transition-colors">07 3267 2400</a>
              </p>
            </div>

            {/* Victoria office */}
            <div>
              <h3 className="text-white/80 text-xs font-semibold uppercase tracking-[0.22em] mb-4">
                Victoria office
              </h3>
              <p className="text-white/60">
                84 Hotham St. (Corporate Office Tower 1)
                <br />
                Preston VIC 3072
              </p>
              <p className="text-white/60 mt-3">
                PO Box 1620 Preston South VIC 3072
              </p>
              <p className="text-white/60 mt-3">
                P: <a href="tel:+61386829160" className="hover:text-rubicon-orange transition-colors">03 8682 9160</a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom legal band */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] md:text-xs text-white/40 uppercase tracking-[0.18em]">
          <p className="text-center md:text-left">
            © {year} Rubicon Design + Construct (QLD) Pty Ltd. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="/privacy" className="hover:text-rubicon-orange transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-rubicon-orange transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </LayoutShell>
    </footer>
  );
};
