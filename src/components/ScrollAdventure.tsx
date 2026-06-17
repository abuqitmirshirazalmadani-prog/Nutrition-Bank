/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ShieldCheck, Cpu, HeartPulse, Sparkles, Milestone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface NarrativeStep {
  id: number;
  heading: string;
  subheading: string;
  description: string;
  bgImage: string;
  layout: 'left' | 'right';
  badge: string;
}

const steps: NarrativeStep[] = [
  {
    id: 1,
    heading: 'Biochemical Baseline',
    subheading: 'Assessing your physical composition',
    description: 'We initiate our journey with a thorough biological assessment. By analyzing your hydration metrics, daily energy patterns, cortisol curves, and glucose metrics, we establish a clean diagnostic baseline.',
    bgImage: 'https://images.unsplash.com/photo-1512151172458-16c026ca080a?auto=format&fit=crop&q=80&w=800',
    layout: 'right',
    badge: 'Phase 01'
  },
  {
    id: 2,
    heading: 'Bespoke Blueprinting',
    subheading: 'Mapping out premium mineral reserves',
    description: 'Our clinical specialists construct a tailored nutritional blueprint. We align specific high-density amino mixes, healthy lipids, and targeted micronutrients to shield your cells and stabilize metabolic output.',
    bgImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    layout: 'left',
    badge: 'Phase 02'
  },
  {
    id: 3,
    heading: 'Dynamic Optimization',
    subheading: 'Iterative feedback & micro-dosing',
    description: 'Wellness is not static. We monitor your sleep cycle telemetry, performance metrics, and energy feedback bi-weekly, continuously modifying food ratios to prevent plateaus and ignite real-time physical vigor.',
    bgImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800',
    layout: 'right',
    badge: 'Phase 03'
  },
  {
    id: 4,
    heading: 'The 80/20 Lifestyle Sovereign',
    subheading: 'Achieving complete metabolic autonomy',
    description: 'We transition you into self-sustaining habits. Master the elegant 80/20 lifestyle rule: clean scientific fueling 80% of the time, combined with 20% high-society dietary flexibility.',
    bgImage: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800',
    layout: 'left',
    badge: 'Phase 04'
  }
];

export default function ScrollAdventure() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    if (!containerRef.current) return;

    const sections = sectionRefs.current.filter(Boolean) as HTMLDivElement[];
    
    // Total height for pinning - every page gets 100vh of scroll distance
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: window.innerWidth < 768 ? `+=${sections.length * 80}%` : `+=${sections.length * 100}%`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      }
    });

    sections.forEach((section, index) => {
      if (index === 0) return; // First slide is already in position

      const leftHalf = section.querySelector('.left-half');
      const rightHalf = section.querySelector('.right-half');
      const content = section.querySelector('.content-box');

      const isMobile = window.innerWidth < 768;

      // Sliding visual halves from opposing vertical angles
      tl.fromTo(leftHalf, 
        { yPercent: isMobile ? -110 : 100 }, 
        { yPercent: 0, ease: 'none', duration: 1 }, 
        index - 1
      )
      .fromTo(rightHalf, 
        { yPercent: isMobile ? 110 : -100 }, 
        { yPercent: 0, ease: 'none', duration: 1 }, 
        index - 1
      )
      .fromTo(content,
        { opacity: 0, scale: 0.95, y: 15 },
        { opacity: 1, scale: 1, y: 0, ease: 'power2.out', duration: 0.4 },
        index - 0.4
      );
    });

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative overflow-hidden h-screen bg-[#0A0A0A] w-full border-t border-b border-white/5">
      {steps.map((step, i) => {
        const idx = i + 1;
        const isLeftImage = step.layout === 'left';
        
        return (
          <div 
            key={idx} 
            ref={el => { sectionRefs.current[i] = el; }}
            className={`absolute inset-0 w-full h-full overflow-hidden ${i === 0 ? "z-10" : "z-20"}`}
          >
            {/* Left Half (Dynamic Image or Elegant Details) */}
            <div className="left-half absolute top-0 left-0 w-full md:w-1/2 h-[50dvh] md:h-full bg-[#0A0A0A] md:border-r border-white/5 overflow-hidden">
               {isLeftImage ? (
                  <div 
                    className="w-full h-full bg-cover bg-center transition-all duration-[1200ms]"
                    style={{ backgroundImage: `url(${step.bgImage})` }}
                  >
                    <div className="absolute inset-0 bg-black/10" />
                  </div>
               ) : (
                  <div className="flex flex-col items-start justify-center h-full p-8 sm:p-12 md:p-16 text-white bg-[#0A0A0A]">
                    <div className="content-box max-w-md space-y-4">
                        <span className="text-brand-accent font-condensed text-xs font-semibold uppercase tracking-[0.3em] mb-2 block">
                          {step.badge} — Step {idx} of 4
                        </span>
                        
                        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-none tracking-tight uppercase">
                          {step.heading}
                        </h2>
                        
                        <p className="font-condensed text-xs sm:text-sm font-semibold text-brand-accent tracking-wider uppercase">
                          {step.subheading}
                        </p>

                        <div className="w-12 h-[1px] bg-brand-accent/40 my-4" />
                        
                        <p className="text-[15px] sm:text-[16px] leading-[1.6] font-sans text-zinc-300 font-normal">
                          {step.description}
                        </p>
                    </div>
                  </div>
               )}
            </div>

            {/* Right Half */}
            <div className="right-half absolute top-[50dvh] md:top-0 left-0 md:left-1/2 w-full md:w-1/2 h-[50dvh] md:h-full bg-[#0A0A0A] overflow-hidden">
               {!isLeftImage ? (
                  <div 
                    className="w-full h-full bg-cover bg-center transition-all duration-[1200ms]"
                    style={{ backgroundImage: `url(${step.bgImage})` }}
                  >
                    <div className="absolute inset-0 bg-black/10" />
                  </div>
               ) : (
                  <div className="flex flex-col items-start justify-center h-full p-8 sm:p-12 md:p-16 text-white bg-[#0A0A0A]">
                    <div className="content-box max-w-md space-y-4">
                        <span className="text-brand-accent font-condensed text-xs font-semibold uppercase tracking-[0.3em] mb-2 block">
                          {step.badge} — Step {idx} of 4
                        </span>
                        
                        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-none tracking-tight uppercase">
                          {step.heading}
                        </h2>
                        
                        <p className="font-condensed text-xs sm:text-sm font-semibold text-brand-accent tracking-wider uppercase">
                          {step.subheading}
                        </p>

                        <div className="w-12 h-[1px] bg-brand-accent/40 my-4" />
                        
                        <p className="text-[15px] sm:text-[16px] leading-[1.6] font-sans text-zinc-300 font-normal">
                          {step.description}
                        </p>
                    </div>
                  </div>
               )}
            </div>
          </div>
        );
      })}

      {/* Decorative Branding Watermark */}
      <div className="absolute inset-x-0 bottom-12 pointer-events-none z-30 flex items-center justify-center opacity-[0.03]">
          <h2 className="text-[12vw] font-serif font-bold uppercase tracking-[0.1em] select-none text-white">
            NUTRITION BANK
          </h2>
      </div>
    </div>
  );
}
