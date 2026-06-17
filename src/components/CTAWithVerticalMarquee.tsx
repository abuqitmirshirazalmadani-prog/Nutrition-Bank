/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, ReactNode } from 'react';
import { MessageSquare, ArrowRight } from 'lucide-react';
import { WHATSAPP_LINK } from '../data';

interface VerticalMarqueeProps {
  children: ReactNode;
  className?: string;
  speed?: number;
}

function VerticalMarquee({
  children,
  className = "",
  speed = 25,
}: VerticalMarqueeProps) {
  return (
    <div
      className={`group flex flex-col overflow-hidden ${className}`}
      style={{ "--duration": `${speed}s` } as React.CSSProperties}
    >
      <div className="flex shrink-0 flex-col animate-marquee-vertical group-hover:[animation-play-state:paused]">
        {children}
      </div>
      <div className="flex shrink-0 flex-col animate-marquee-vertical group-hover:[animation-play-state:paused]" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

const marqueeItems = [
  "Insulin Stabilization",
  "Mitochondrial Fueling",
  "Cellular Fortification",
  "Glycemic Control",
  "Skeletal Preservation",
  "Post-Workout Synthesis",
  "Lactose-Free Purity",
  "Micro-Nutrient Density"
];

interface CTAWithVerticalMarqueeProps {
  onFormulationsClick: () => void;
}

export default function CTAWithVerticalMarquee({ onFormulationsClick }: CTAWithVerticalMarqueeProps) {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marqueeContainer = marqueeRef.current;
    if (!marqueeContainer) return;

    const updateOpacity = () => {
      const items = marqueeContainer.querySelectorAll('.marquee-item');
      const containerRect = marqueeContainer.getBoundingClientRect();
      const centerY = containerRect.top + containerRect.height / 2;

      items.forEach((item) => {
        const itemRect = item.getBoundingClientRect();
        const itemCenterY = itemRect.top + itemRect.height / 2;
        const distance = Math.abs(centerY - itemCenterY);
        const maxDistance = containerRect.height / 2;
        const normalizedDistance = Math.min(distance / maxDistance, 1);
        const opacity = Math.max(0.05, 1 - normalizedDistance * 0.85);
        (item as HTMLElement).style.opacity = opacity.toString();
      });
    };

    const animationFrame = () => {
      updateOpacity();
      requestAnimationFrame(animationFrame);
    };

    const frame = requestAnimationFrame(animationFrame);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="min-h-[80vh] bg-[#0A0A0A] text-white flex items-center justify-center px-6 py-20 overflow-hidden border-b border-white/5 relative">
      
      {/* Abstract neon glow underlay */}
      <div className="absolute top-1/2 left-2/3 -translate-y-1/2 -translate-x-1/2 w-[30vw] h-[30vw] bg-brand-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Content column styled like elite high fashion brand */}
          <div className="space-y-8 max-w-xl">
            <span className="font-condensed text-xs font-semibold uppercase tracking-[0.4em] text-brand-accent block">
              Optimize Yours Today
            </span>
            
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white uppercase leading-[1.05] tracking-tight">
              SCULPT YOUR <br />
              METABOLIC <span className="font-serif italic font-normal text-brand-accent tracking-normal lowercase">autonomy</span>
            </h1>

            <p className="font-sans text-[16px] md:text-[17px] text-zinc-300 font-normal leading-[1.6]">
              We translate rigorous science into your daily energetic reality. 
              Book a private consultation with our clinical specialist to isolate your biological parameters.
            </p>

            {/* Custom CTA Actions */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-8 py-4 bg-brand-accent text-black rounded-full font-condensed text-xs font-semibold uppercase tracking-wider overflow-hidden transition-all duration-300 hover:scale-102 hover:shadow-lg hover:shadow-brand-accent/20"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <MessageSquare size={13} />
                  <span>Initiate Consultation</span>
                </span>
              </a>

              <button
                onClick={onFormulationsClick}
                className="group relative px-8 py-4 border border-white/10 bg-[#1C1C1C] hover:border-brand-accent text-white rounded-full font-condensed text-xs font-semibold uppercase tracking-wider overflow-hidden transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span>Explore Formulations</span>
                  <ArrowRight size={12} className="text-zinc-400 group-hover:text-brand-accent group-hover:translate-x-0.5 transition-all duration-300" />
                </span>
              </button>
            </div>
          </div>

          {/* Right Column containing the beautiful fading vertical marquee */}
          <div 
            ref={marqueeRef} 
            className="relative h-[450px] lg:h-[550px] flex items-center justify-center border-l border-white/5 pl-8 lg:pl-16 overflow-hidden"
          >
            <div className="relative w-full h-full">
              <VerticalMarquee speed={18} className="h-full">
                {marqueeItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold tracking-wide py-5 uppercase marquee-item transition-opacity duration-300 text-zinc-100 hover:text-brand-accent cursor-default"
                  >
                    {item}
                  </div>
                ))}
              </VerticalMarquee>
              
              {/* Top and Bottom absolute gradient vignettes to create extreme deep transparency effect */}
              <div className="pointer-events-none absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent z-10" />
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent z-10" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
