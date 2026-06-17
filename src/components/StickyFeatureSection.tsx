/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState, useEffect } from 'react';
import { Sparkles, Check, Activity, Target, Zap } from 'lucide-react';
import { WELLNESS_PLANS, WHATSAPP_LINK } from '../data';

// Custom lightweight IntersectionObserver hook inside the file
const useScrollIntersection = () => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1,
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, inView] as const;
};

export default function StickyFeatureSection() {
  const [headerRef, headerInView] = useScrollIntersection();
  const [pRef, pInView] = useScrollIntersection();

  return (
    <div id="wellness-plans-blueprint" className="bg-[#0A0A0A] text-white py-24 border-t border-b border-white/5">
      <div className="px-[5%]">
        <div className="max-w-7xl mx-auto">
          
          {/* Header Block with smooth sliding transition */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="font-condensed text-xs font-semibold uppercase tracking-[0.4em] text-brand-accent block mb-3">
              Elite Wellness Plans
            </span>
            <h2 
              ref={headerRef}
              className={`font-serif text-4xl md:text-6xl font-bold uppercase tracking-tight text-white leading-tight transition-all duration-1000 ease-out ${
                headerInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              METABOLIC <span className="font-serif italic font-normal text-brand-accent tracking-normal lowercase">blueprints</span>
            </h2>
            <p 
              ref={pRef}
              className={`font-sans text-[16px] md:text-[17px] text-zinc-400 mt-4 transition-all duration-1000 ease-out delay-200 max-w-md mx-auto font-normal leading-[1.6] ${
                pInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              Choose your tier of personalization. We analyze stress, rest, and nutritional biochem to optimize your daily health.
            </p>
          </div>

          {/* Stacking Sticky Cards container */}
          <div className="w-full relative space-y-24">
            {WELLNESS_PLANS.map((plan, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={plan.id}
                  className="bg-[#0A0A0A] border border-white/10 grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 p-8 md:p-16 rounded-3xl sticky"
                  style={{ 
                    top: '120px', 
                    boxShadow: '0 -20px 40px rgba(0,0,0,0.5)'
                  }}
                >
                  {/* Left Column: Details & Pillars */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <span className="font-condensed text-xs font-semibold tracking-wider text-brand-accent border border-brand-accent/20 px-3 py-1 rounded">
                          {plan.duration}
                        </span>
                        {plan.price && (
                          <span className="font-condensed text-xl font-bold text-white tracking-widest text-brand-accent">
                            {plan.price}
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-3xl md:text-4xl font-bold text-white uppercase tracking-tight">
                        {plan.title}
                      </h3>

                      <p className="font-sans text-[16px] md:text-[17px] text-zinc-300 font-normal leading-[1.6]">
                        {plan.description}
                      </p>

                      {/* Pillars list */}
                      <div className="space-y-3 pt-2">
                        <span className="font-condensed text-xs font-semibold uppercase tracking-wider text-zinc-500 block mb-1">
                          Core Pillars:
                        </span>
                        {plan.pillars.map((pillar, pIdx) => (
                          <div key={pIdx} className="flex items-start space-x-3">
                            <Check size={14} className="text-brand-accent mt-0.5 flex-shrink-0" />
                            <span className="font-sans text-xs text-zinc-300">
                              {pillar}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Process Phases */}
                      <div className="space-y-3 pt-2">
                        <span className="font-condensed text-xs font-semibold uppercase tracking-wider text-zinc-500 block mb-1">
                          Chronological Stepper:
                        </span>
                        {plan.process.map((step, sIdx) => (
                          <div key={sIdx} className="flex items-center space-x-2.5">
                            <span className="font-condensed text-sm font-bold text-brand-accent w-4">
                              0{sIdx + 1}
                            </span>
                            <span className="font-sans text-xs text-zinc-400 font-light">
                              {step}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/5">
                      <a
                        href={`${WHATSAPP_LINK}&text=Hi%20Nutrition%20Bank,%20I'm%20ready%20to%20enroll%20in%20the%20${encodeURIComponent(plan.title)}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-brand-accent hover:bg-brand-accent/90 text-black px-8 py-4 font-condensed text-xs font-semibold uppercase tracking-widest rounded-full transition-all duration-400"
                      >
                        <Zap size={14} />
                        <span>Initiate Plan Blueprint</span>
                      </a>
                    </div>
                  </div>

                  {/* Right Column: Immersive visual crop with corner lines */}
                  <div className="lg:col-span-5 relative mt-8 lg:mt-0 min-h-[300px]">
                    <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-brand-accent/30 z-10" />
                    <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-brand-accent/30 z-10" />
                    <div className="w-full h-full rounded-2xl overflow-hidden relative">
                      <img 
                        src={plan.imageUrl} 
                        alt={plan.title}
                        loading="lazy"
                        className="w-full h-full object-cover hover:scale-105 transition-all duration-1000"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
}
