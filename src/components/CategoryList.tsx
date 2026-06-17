/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ShieldCheck, Cpu, HeartPulse, Sparkles, ArrowRight } from 'lucide-react';
import { CORE_BENEFITS } from '../data';

export default function CategoryList() {
  const [hoveredID, setHoveredID] = useState<string | null>(null);

  // Return matching elegant react icon to represent scientific pillars
  const getBenefitIcon = (iconName: string, isHovered: boolean) => {
    const cls = `h-6 w-6 transition-all duration-300 ${isHovered ? 'text-brand-accent scale-110' : 'text-zinc-500'}`;
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className={cls} />;
      case 'Cpu':
        return <Cpu className={cls} />;
      case 'HeartPulse':
        return <HeartPulse className={cls} />;
      default:
        return <Sparkles className={cls} />;
    }
  };

  return (
    <div id="benefits-pillars" className="w-full bg-[#0A0A0A] text-white py-24 px-6 md:px-12 border-b border-white/5">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center mb-16 md:mb-24">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-brand-accent/20 bg-brand-accent/5 mb-6 text-brand-accent">
            <Sparkles size={18} className="animate-pulse" />
          </div>
          <span className="font-condensed text-xs font-semibold uppercase tracking-[0.4em] text-brand-accent block mb-2">
            The Science Foundations
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold uppercase tracking-tight">
            PILLARS OF <span className="font-serif italic font-normal text-brand-accent tracking-normal lowercase">wellness</span>
          </h1>
          <p className="font-sans text-[16px] md:text-[17px] text-zinc-400 max-w-sm mx-auto mt-4 font-normal leading-[1.6]">
            We reject temporary fixes. Our methodology leverages systemic cellular data and deep biochemistry alignment.
          </p>
        </div>

        {/* Categories / Benefits List with custom interactive scaling */}
        <div className="space-y-4">
          {CORE_BENEFITS.map((benefit) => {
            const isHovered = hoveredID === benefit.id;
            return (
              <div
                key={benefit.id}
                className="relative group"
                onMouseEnter={() => setHoveredID(benefit.id)}
                onMouseLeave={() => setHoveredID(null)}
              >
                {/* Dynamic Container height with customized transition speed */}
                <div
                  className={`relative overflow-hidden border bg-[#1C1C1C]/40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer rounded-2xl ${
                    isHovered
                      ? 'min-h-[160px] border-brand-accent/70 shadow-[0_0_35px_rgba(198,224,59,0.06)] bg-[#1C1C1C]'
                      : 'min-h-[110px] border-white/5 hover:border-brand-accent/30'
                  }`}
                >
                  {/* High Quality Corner brackets appearing only on hover */}
                  {isHovered && (
                    <>
                      <div className="absolute top-4 left-4 w-6 h-6">
                        <div className="absolute top-0 left-0 w-3 h-[1px] bg-brand-accent" />
                        <div className="absolute top-0 left-0 w-[1px] h-3 bg-brand-accent" />
                      </div>
                      <div className="absolute bottom-4 right-4 w-6 h-6">
                        <div className="absolute bottom-0 right-0 w-3 h-[1px] bg-brand-accent" />
                        <div className="absolute bottom-0 right-0 w-[1px] h-3 bg-brand-accent" />
                      </div>
                    </>
                  )}

                  {/* Core Content */}
                  <div className="p-6 md:p-8 flex items-start gap-5 md:gap-7 h-full">
                    
                    {/* Floating Left Icon */}
                    <div className="mt-1 flex-shrink-0">
                      {getBenefitIcon(benefit.iconName, isHovered)}
                    </div>

                    {/* Explanatory description text block */}
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <h3
                          className={`font-serif text-xl md:text-2xl font-bold transition-colors duration-400 uppercase tracking-wide ${
                            isHovered ? 'text-brand-accent' : 'text-white'
                          }`}
                        >
                          {benefit.title}
                        </h3>
                        <span className="font-condensed text-xs font-semibold uppercase tracking-wider text-brand-accent">
                          {benefit.subtitle}
                        </span>
                      </div>

                      {/* Expandable description containing metabolic details */}
                      <p
                        className={`font-sans text-[15px] sm:text-[16px] leading-[1.6] transition-all duration-500 font-normal ${
                          isHovered 
                            ? 'text-zinc-300 max-h-[300px] opacity-100 mt-2' 
                            : 'text-zinc-500 max-h-[40px] overflow-hidden opacity-100'
                        }`}
                      >
                        {benefit.description}
                      </p>
                    </div>

                    {/* Minimalist interactive indicators */}
                    <div className="self-center flex-shrink-0 hidden sm:block">
                      <ArrowRight 
                        size={16} 
                        className={`transition-all duration-500 ${
                          isHovered ? 'text-brand-accent translate-x-1.5' : 'text-zinc-700'
                        }`}
                      />
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
