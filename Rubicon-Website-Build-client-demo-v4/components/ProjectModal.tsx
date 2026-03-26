'use client';

import React, { useEffect, useState } from 'react';
import { X, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [dominantColor, setDominantColor] = useState<string>('rgba(0,0,0,0.65)');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && project) {
      setActiveImage(project.imageUrl);
      setActiveImageIndex(0);
      setIsAnimating(false);
      setTimeout(() => setIsAnimating(true), 50);
    }
  }, [isOpen, project]);

  useEffect(() => {
    if (!activeImage) return;
    setIsAnimating(false);
    const timer = setTimeout(() => setIsAnimating(true), 50);
    return () => clearTimeout(timer);
  }, [activeImage]);

  useEffect(() => {
    if (!activeImage) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = activeImage;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = 50;
        canvas.height = 50;
        ctx.drawImage(img, 0, 0, 50, 50);

        const imageData = ctx.getImageData(0, 0, 50, 50);
        const data = imageData.data;

        let r = 0, g = 0, b = 0;
        const count = data.length / 4;

        for (let i = 0; i < data.length; i += 4) {
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
        }

        r = Math.floor(r / count * 0.2);
        g = Math.floor(g / count * 0.2);
        b = Math.floor(b / count * 0.2);

        setDominantColor(`rgba(${r},${g},${b},0.65)`);
      } catch {
        setDominantColor('rgba(0,0,0,0.65)');
      }
    };

    img.onerror = () => {
      setDominantColor('rgba(0,0,0,0.65)');
    };
  }, [activeImage]);

  useEffect(() => {
    if (!isOpen || !project) return;

    const all = [project.imageUrl, ...(project.gallery || [])];
    if (all.length <= 1) return;

    const timer = setInterval(() => {
      setActiveImageIndex(prev => {
        const next = (prev + 1) % all.length;
        setActiveImage(all[next]);
        return next;
      });
    }, 6000);

    return () => clearInterval(timer);
  }, [isOpen, project]);

  if (!isOpen || !project) return null;

  const allImages = [project.imageUrl, ...(project.gallery || [])];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
      <div
        className="absolute inset-0 bg-rubicon-dark/95 backdrop-blur-xl animate-modal-backdrop"
        onClick={onClose}
      ></div>

      <div
        className="relative w-full max-w-7xl h-full max-h-[90vh] shadow-2xl overflow-hidden flex flex-col animate-modal-panel rounded-sm border border-white/20"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.4)',
          backdropFilter: 'blur(10px) saturate(180 percent)',
          WebkitBackdropFilter: 'blur(10px) saturate(180 percent)'
        }}
      >

        <button
          onClick={onClose}
          className="absolute top-0 right-0 z-50 p-6 text-white hover:text-rubicon-orange transition-colors bg-gradient-to-bl from-black/50 to-transparent"
        >
          <X size={32} />
        </button>

        <div className="flex flex-col h-full">

          <div
            className="relative flex-1 overflow-hidden group"
            style={{
              backgroundColor: 'rgba(255,255,255,0.4)',
              backdropFilter: 'blur(10px) saturate(180 percent)',
              WebkitBackdropFilter: 'blur(10px) saturate(180 percent)'
            }}
          >
            <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-black/30">
              <div
                className={`w-full h-full transition-all ease-linear will-change-transform
                  ${isAnimating ? 'scale-110 opacity-100' : 'scale-100 opacity-0'}
                `}
                style={{
                  transitionDuration: '8000ms',
                  transitionProperty: 'transform, opacity'
                }}
              >
                <img
                  src={activeImage || ''}
                  alt={project.title}
                  className="w-full h-full"
                  style={{
                    objectFit: 'contain',
                    objectPosition: 'center',
                    filter: 'drop-shadow(0 0 15px rgba(255,107,0,0.1))'
                  }}
                />
              </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none"></div>

            <div className="absolute bottom-0 left 0 w-full p-8 md:p-12 z-20">
              <h2 className="text-3xl md:text-4xl lg:text-3xl font-serif text-white mb-4 leading-tight drop-shadow-xl">
                {project.title}
              </h2>

              <div className="flex flex-wrap items-center gap-6 md:gap-8 text-sm font-bold tracking-widest">
                {project.location && (
                  <div className="flex items-center gap-2 text-rubicon-orange">
                    <MapPin size={18} />
                    {project.location}
                  </div>
                )}
                {project.year && (
                  <div className="flex items-center gap-2 text-rubicon-orange">
                    <Calendar size={18} />
                    {project.year}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div
            className="h-auto border-t border-white/20 px 6 py 4 md:px 12 md:py 4 flex flex-col md:flex-row items-center justify-between gap 3 z 30 shadow-[0_ -10px_30px_rgba(0,0,0,0.5)]"
            style={{
              backgroundColor: 'rgba(255,255,255,0.4)',
              backdropFilter: 'blur(10px) saturate(180 percent)',
              WebkitBackdropFilter: 'blur(10px) saturate(180 percent)'
            }}
          >

            <div className="flex gap 2 md:gap 3 flex-wrap md:flex-nowrap max-w-full md:max-w-[75 percent]">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveImage(img);
                    setActiveImageIndex(idx);
                  }}
                  className={`relative h-14 w-20 md:h-16 md:w-24 flex-shrink-0 overflow-hidden rounded-sm transition-all duration-500 border-2
                    ${activeImage === img
                      ? 'border-rubicon-orange opacity-100 shadow-[0_0_5px_rgba(255,107,0,0.3)] animate-pulse-glow-half'
                      : 'border-white/10 opacity-50 hover:opacity-100 hover:border-white/30'
                    }
                  `}
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.4)',
                    backdropFilter: 'blur(10px) saturate(180 percent)',
                    WebkitBackdropFilter: 'blur(10px) saturate(180 percent)'
                  }}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full"
                    style={{
                      objectFit: 'contain',
                      objectPosition: 'center'
                    }}
                  />
                </button>
              ))}
            </div>

            <a
              href="#contact"
              onClick={onClose}
              className="hidden md:flex items-center gap 3 text-white font-bold uppercase tracking-widest text-xs hover:text-rubicon-orange transition-colors whitespace-nowrap"
            >
              Start your project <ArrowRight size={16} />
            </a>

          </div>
        </div>
      </div>
    </div>
  );
};
