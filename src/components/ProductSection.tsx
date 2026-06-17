/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Activity, MessageSquare } from 'lucide-react';
import { PRODUCT_DRINKS, WHATSAPP_LINK } from '../data';
import { ProductItem } from '../types';

export default function ProductSection() {
  
  // Stagger configurations for entering layout sections
  const blockVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div id="product-immersive-showcase" className="bg-[#0A0A0A] text-white py-12">
      
      {/* Editorial Header */}
      <div className="max-w-4xl mx-auto text-center px-6 mb-24 mt-12">
        <span className="font-condensed text-xs font-semibold uppercase tracking-[0.4em] text-brand-accent block mb-3">
          Luxury Liquid Elixirs
        </span>
        <h2 className="font-serif text-4xl md:text-6xl font-bold uppercase tracking-tight text-white leading-tight">
          CINEMATIC <br />
          <span className="font-serif italic font-normal text-brand-accent tracking-normal lowercase">formulations</span>
        </h2>
        <p className="font-sans text-[16px] md:text-[17px] text-zinc-400 max-w-md mx-auto mt-6 font-normal leading-[1.6]">
          One formula per viewport, designed to command desire and intense metabolic focus.
        </p>
      </div>

      <div className="space-y-36">
        {PRODUCT_DRINKS.map((drink: ProductItem, index: number) => {
          const isEven = index % 2 === 0;

          return (
            <section 
              key={drink.id}
              className="min-h-[90vh] flex items-center justify-center relative overflow-hidden px-6 md:px-12 py-16 border-b border-white/5"
            >
              {/* Giant abstract light blur of matching colors */}
              <div 
                className="absolute w-[40vw] h-[40vw] rounded-full blur-[150px] pointer-events-none opacity-10"
                style={{
                  backgroundColor: drink.accentColor,
                  top: isEven ? '10%' : '40%',
                  left: isEven ? '10%' : '50%'
                }}
              />

              {/* Watermark in background */}
              <div className="absolute right-10 top-1/2 -translate-y-1/2 font-serif font-bold text-white/[0.02] text-[15vw] select-none pointer-events-none leading-none uppercase">
                {drink.category.split(' ')[0]}
              </div>

              <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                
                {/* Left Side: Product Shot with magnetic scale */}
                <motion.div 
                   initial="hidden"
                   whileInView="visible"
                   viewport={{ once: true, margin: "-100px" }}
                   variants={blockVariants}
                   className={`lg:col-span-6 flex justify-center ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="relative group w-full max-w-md">
                    
                    {/* Glowing highlight ring */}
                    <div 
                      className="absolute -inset-2 rounded-2xl blur-xl opacity-20 group-hover:opacity-45 transition-opacity duration-1000"
                      style={{
                        background: `radial-gradient(circle, ${drink.accentColor} 0%, transparent 70%)`
                      }}
                    />

                    {/* Decorative metadata badges typical of luxury brands */}
                    <div className="absolute -top-4 -left-4 bg-[#0A0A0A] border border-white/10 px-4 py-2 rounded font-condensed text-xs font-semibold uppercase tracking-widest text-[#C6E03B] z-20">
                      {drink.category}
                    </div>

                    <div className="bg-[#1C1C1C] border border-white/5 rounded-2xl overflow-hidden aspect-[4/5] relative">
                      <img 
                        src={drink.imageUrl} 
                        alt={drink.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-[1500ms] ease-out"
                        referrerPolicy="no-referrer"
                      />

                      {/* Scientific highlight panel appearing on hover */}
                      <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black via-black/85 to-transparent pt-12 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500 opacity-90">
                        <span className="font-condensed text-xs font-semibold uppercase tracking-wider text-brand-accent flex items-center gap-1.5 mb-1">
                          <Activity size={10} />
                          Clinical Note
                        </span>
                        <p className="font-sans text-[11px] text-zinc-400 font-light leading-relaxed">
                          {drink.scientificNotes}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Right Side: High-End Editorial Description */}
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={blockVariants}
                  className={`lg:col-span-6 flex flex-col space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  {/* Category Tracker */}
                  <div className="flex items-center space-x-2">
                    <span className="font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
                      {drink.subCategory}
                    </span>
                  </div>

                  {/* Main Title */}
                  <h3 className="font-serif text-3xl md:text-5xl font-bold text-white uppercase tracking-tight leading-none">
                    {drink.name}
                  </h3>

                  {/* Elegant Divider */}
                  <div 
                    className="w-20 h-[1.5px] transition-all duration-500" 
                    style={{ backgroundColor: drink.accentColor }}
                  />

                  {/* Core Description with high contrast line height */}
                  <p className="font-sans text-[16px] md:text-[17px] text-zinc-300 font-normal leading-[1.6]">
                    {drink.description}
                  </p>

                  {/* Mini-Steppers / Scientific features list */}
                  <div className="space-y-3 pt-2">
                    {drink.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start space-x-3 group/item cursor-default">
                        <span 
                          className="h-1.5 w-1.5 rounded-full mt-2 transition-transform duration-300 group-hover/item:scale-130"
                          style={{ backgroundColor: drink.accentColor }}
                        />
                        <span className="font-sans text-xs text-zinc-300 group-hover/item:text-white transition-colors">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Immersive CTA targeting precise WhatsApp inquiry */}
                  <div className="pt-6">
                    <a 
                      href={`${WHATSAPP_LINK}&text=Hi%20Nutrition%20Bank,%20I'm%20interested%20in%20learning%20more%20about%20the%20${encodeURIComponent(drink.name)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 font-condensed text-xs font-semibold tracking-widest uppercase border border-white/10 hover:border-brand-accent px-6 py-3.5 rounded-full bg-[#1C1C1C] text-white hover:bg-brand-accent hover:text-black transition-all duration-500"
                    >
                      <MessageSquare size={13} />
                      <span>Order Prescription Formulation</span>
                      <ArrowRight size={12} className="text-zinc-500" />
                    </a>
                  </div>

                </motion.div>

              </div>
            </section>
          );
        })}
      </div>

    </div>
  );
}
