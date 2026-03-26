import React from 'react';
import { Quote } from 'lucide-react';
import { testimonials } from '../data/mockData';
import { LayoutShell } from './LayoutShell';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-rubicon-light">
      <LayoutShell>
        <div className="text-center mb-16">
          <Quote className="mx-auto w-12 h-12 text-rubicon-orange opacity-50 mb-6" />
          <h2 className="font-serif text-4xl md:text-5xl text-rubicon-dark mb-4">Client Partners</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {testimonials.map((item, index) => (
            <div
              key={item.id}
              className={`bg-white p-10 md:p-14 shadow-sm relative ${index === 0 ? 'border-t-4 border-rubicon-orange' : ''}`}
            >
              <p className="font-serif text-xl md:text-2xl text-rubicon-dark leading-relaxed italic mb-8">
                "{item.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-rubicon-dark/20"></div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-widest text-rubicon-dark">{item.author}</h4>
                  <p className="text-xs text-rubicon-dark/60 mt-1">{item.role}</p>
                  <p className="text-xs text-rubicon-orange mt-1 font-medium">{item.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </LayoutShell>
    </section>
  );
};