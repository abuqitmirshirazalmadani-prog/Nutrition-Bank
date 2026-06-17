/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { FAQS } from '../data';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Toggle index state supporting clean toggles
  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq-science" className="bg-[#0A0A0A] text-white py-24 px-6 md:px-12 border-b border-white/5">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center mb-16 md:mb-20">
          <span className="font-condensed text-xs font-semibold uppercase tracking-[0.4em] text-brand-accent block mb-3">
            Inquiries Decoded
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold uppercase tracking-tight">
            SCIENCE & <span className="font-serif italic font-normal text-brand-accent tracking-normal lowercase">answers</span>
          </h2>
          <p className="font-sans text-[16px] md:text-[17px] text-zinc-400 max-w-sm mx-auto mt-4 font-normal leading-[1.6]">
            Shedding light on nutritional biochemistry, habits, insulin controls, and sustainable results.
          </p>
        </div>

        {/* Accordions containing direct answers */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div 
                key={faq.id}
                className="border-b border-white/5 pb-4 transition-colors duration-300"
              >
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full flex items-center justify-between text-left py-4 hover:text-brand-accent transition-colors focus:outline-none group"
                >
                  <span className="font-serif text-lg sm:text-xl font-bold tracking-wide pr-6 uppercase flex items-center gap-3">
                    <span className="font-condensed text-sm font-bold text-zinc-600 group-hover:text-brand-accent transition-colors">
                      0{idx + 1}
                    </span>
                    {faq.question}
                  </span>
                  
                  {/* Custom Minimalist Indicator */}
                  <span className="flex-shrink-0 p-2 border border-white/5 rounded-full bg-white/5 group-hover:border-brand-accent group-hover:bg-brand-accent/5 transition-all duration-300">
                    {isOpen ? (
                      <Minus size={14} className="text-brand-accent" />
                    ) : (
                      <Plus size={14} className="text-zinc-400 group-hover:text-brand-accent" />
                    )}
                  </span>
                </button>

                {/* Animated Height Expansion Container */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="py-2 pr-10 pl-7 font-sans text-[15px] sm:text-[16px] text-zinc-300 font-normal leading-[1.6]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
