import React, { useEffect } from 'react';
import { Contact } from './Contact';
import { MapPin } from 'lucide-react';
import { LayoutShell } from './LayoutShell';

export const ContactPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-white min-h-screen">
            {/* Header */}
            <section className="relative bg-rubicon-dark overflow-hidden">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-rubicon-dark via-rubicon-dark/95 to-black/60"></div>

                {/* Content */}
                <LayoutShell className="pt-32 md:pt-40 pb-16 md:pb-24">
                    <div className="max-w-4xl">
                        <h4 className="text-rubicon-orange font-black uppercase tracking-[0.2em] text-sm mb-4 animate-fade-in-up">
                            Get in Touch
                        </h4>
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] tracking-[-0.02em] mb-6 md:mb-8 animate-fade-in-delayed">
                            Start the <br />
                            <span className="italic opacity-60">Conversation.</span>
                        </h1>
                        <p className="text-base md:text-lg text-white/75 font-light leading-relaxed max-w-2xl animate-fade-in-delayed" style={{ animationDelay: '0.4s' }}>
                            Ready to transform your venue? We are here to answer your questions and help you define your vision.
                        </p>
                    </div>
                </LayoutShell>
            </section>

            {/* Contact Form Section Integration */}
            <Contact />

            {/* Map Section */}
            <section className="py-20 w-full bg-rubicon-dark relative overflow-hidden">
                {/* World Map Background */}
                <div className="absolute inset-0 opacity-30 mix-blend-luminosity pointer-events-none" style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}></div>

                <LayoutShell className="relative z-10">
                    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Brisbane Office */}
                        <div
                            className="p-6 md:p-8 flex flex-col h-full rounded-[3px] border border-white/20 shadow-xl shadow-black/5"
                            style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(10px) saturate(180%)',
                                WebkitBackdropFilter: 'blur(10px) saturate(180%)'
                            }}
                        >
                            <div className="flex items-center justify-center gap-3 mb-6">
                                <MapPin className="w-6 h-6 text-rubicon-orange" />
                                <h3 className="font-serif text-2xl font-semibold text-white">Brisbane Office</h3>
                            </div>

                            <div className="w-full h-64 bg-gray-200 mb-6 overflow-hidden relative border border-gray-100">
                                <iframe
                                    width="100%"
                                    height="100%"
                                    frameBorder="0"
                                    scrolling="no"
                                    marginHeight={0}
                                    marginWidth={0}
                                    src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=1110%20Kingsford%20Smith%20Drive,%20Eagle%20Farm%20QLD%204009+(Rubicon%20Design%20%2B%20Construct)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                                    className="grayscale filter contrast-[0.9] opacity-90 hover:opacity-100 transition-opacity duration-300"
                                    title="Brisbane Office Map"
                                ></iframe>
                            </div>

                            <div className="mt-auto text-center">
                                <p className="text-white/70 mb-6 leading-relaxed">
                                    1110 Kingsford Smith Drive,<br />
                                    Eagle Farm QLD 4009
                                </p>
                                <a href="https://www.google.com/maps/search/?api=1&query=Rubicon+Design+%26+Construct+Brisbane+1110+Kingsford+Smith+Drive+Eagle+Farm+QLD+4009" target="_blank" rel="noreferrer" className="inline-block px-6 py-3 bg-white border border-white text-rubicon-dark uppercase tracking-widest text-xs font-bold hover:bg-rubicon-orange hover:text-white hover:border-rubicon-orange transition-all duration-300">
                                    Get Directions
                                </a>
                            </div>
                        </div>

                        {/* Victoria Office */}
                        <div
                            className="p-6 md:p-8 flex flex-col h-full rounded-[3px] border border-white/20 shadow-xl shadow-black/5"
                            style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(10px) saturate(180%)',
                                WebkitBackdropFilter: 'blur(10px) saturate(180%)'
                            }}
                        >
                            <div className="flex items-center justify-center gap-3 mb-6">
                                <MapPin className="w-6 h-6 text-rubicon-orange" />
                                <h3 className="font-serif text-2xl font-semibold text-white">Victoria Office</h3>
                            </div>

                            <div className="w-full h-64 bg-gray-200 mb-6 overflow-hidden relative border border-gray-100">
                                <iframe
                                    width="100%"
                                    height="100%"
                                    frameBorder="0"
                                    scrolling="no"
                                    marginHeight={0}
                                    marginWidth={0}
                                    src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=84%20Hotham%20St,%20Preston%20VIC%203072+(Rubicon%20Design%20%2B%20Construct)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                                    className="grayscale filter contrast-[0.9] opacity-90 hover:opacity-100 transition-opacity duration-300"
                                    title="Victoria Office Map"
                                ></iframe>
                            </div>

                            <div className="mt-auto text-center">
                                <p className="text-white/70 mb-6 leading-relaxed">
                                    84 Hotham St. (Corporate Office Tower 1)<br />
                                    Preston VIC 3072
                                </p>
                                <a href="https://www.google.com/maps/search/?api=1&query=Rubicon+Design+%26+Construct+Victoria+84+Hotham+St+Preston+VIC+3072" target="_blank" rel="noreferrer" className="inline-block px-6 py-3 bg-white border border-white text-rubicon-dark uppercase tracking-widest text-xs font-bold hover:bg-rubicon-orange hover:text-white hover:border-rubicon-orange transition-all duration-300">
                                    Get Directions
                                </a>
                            </div>
                        </div>
                    </div>
                </LayoutShell>
            </section>

        </div>
    );
};
