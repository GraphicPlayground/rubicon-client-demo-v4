import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { LayoutShell } from './LayoutShell';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export const Contact: React.FC = () => {
  const [ref, isInView] = useIntersectionObserver<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="contact" className="py-24 bg-white">
      <LayoutShell>
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">

          {/* Left: Info */}
          <div ref={ref}>
            <h4 className={`text-rubicon-orange font-bold uppercase tracking-widest text-sm mb-4 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>Contact Us</h4>
            <h2 className={`font-serif text-4xl md:text-4xl lg:text-5xl 2xl:text-6xl text-rubicon-dark mb-8 leading-[1.1] ${isInView ? 'animate-fade-in-delayed' : 'opacity-0'}`}>
              Let's create something <br />
              <span className="italic opacity-60">extraordinary.</span>
            </h2>
            <p className={`text-rubicon-dark/70 mb-12 leading-relaxed ${isInView ? 'animate-fade-in-delayed' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              Whether you have a clear vision or are just starting to explore the possibilities, we're here to partner with you every step of the way.
            </p>

            <div className="space-y-8">
              <div className={`flex items-start gap-6 group ${isInView ? 'animate-fade-in-delayed' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
                <div className="p-4 bg-rubicon-light group-hover:bg-rubicon-orange transition-colors duration-300">
                  <Phone size={24} className="text-rubicon-dark group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h5 className="font-bold text-rubicon-dark uppercase text-xs tracking-widest mb-2 group-hover:text-rubicon-orange transition-colors">Brisbane</h5>
                  <a href="tel:+61732672400" className="font-serif text-xl text-rubicon-dark group-hover:text-rubicon-orange transition-colors">
                    07 3267 2400
                  </a>

                  <h5 className="font-bold text-rubicon-dark uppercase text-xs tracking-widest mb-2 mt-4 group-hover:text-rubicon-orange transition-colors">Melbourne</h5>
                  <a href="tel:+61386829160" className="font-serif text-xl text-rubicon-dark group-hover:text-rubicon-orange transition-colors">
                    03 8682 9160
                  </a>
                </div>
              </div>

              <div className={`flex items-start gap-6 group ${isInView ? 'animate-fade-in-delayed' : 'opacity-0'}`} style={{ animationDelay: '0.8s' }}>
                <div className="p-4 bg-rubicon-light group-hover:bg-rubicon-orange transition-colors duration-300">
                  <Mail size={24} className="text-rubicon-dark group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h5 className="font-bold text-rubicon-dark uppercase text-xs tracking-widest mb-2 group-hover:text-rubicon-orange transition-colors">Email</h5>
                  <a
                    href="mailto:contact@rubiconconstruct.com.au"
                    className="font-serif text-xl text-rubicon-dark border-b border-transparent group-hover:border-rubicon-orange group-hover:text-rubicon-orange transition-colors"
                  >
                    contact@rubiconconstruct.com.au
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-rubicon-light p-8 md:p-12">
            <h3 className="font-serif text-2xl text-rubicon-dark mb-8">Request a Call Back</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-rubicon-dark mb-2">First Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-rubicon-orange transition-colors text-rubicon-dark" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-rubicon-dark mb-2">Last Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-rubicon-orange transition-colors text-rubicon-dark" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-rubicon-dark mb-2">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-rubicon-orange transition-colors text-rubicon-dark" />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-rubicon-dark mb-2">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-gray-300 py-3 focus:outline-none focus:border-rubicon-orange transition-colors text-rubicon-dark resize-none"></textarea>
              </div>

              <button type="button" className="mt-4 px-8 py-4 bg-rubicon-dark text-white font-bold uppercase tracking-widest text-xs hover:bg-rubicon-orange transition-colors duration-300 w-full md:w-auto">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </LayoutShell>
    </section>
  );
};