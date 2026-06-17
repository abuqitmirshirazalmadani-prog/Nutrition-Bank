/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'framer-motion';
import { ArrowDown, MessageSquare, ShieldAlert } from 'lucide-react';
import { WHATSAPP_LINK } from '../data';

interface HeroSectionProps {
  onExploreClick: () => void;
}

export default function HeroSection({ onExploreClick }: HeroSectionProps) {
  
  // High-performance Framer Motion stagger orchestrator
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Custom slow luxury curve
      },
    },
  };

  return (
    <section id="hero-cinematic" className="relative h-screen w-full flex items-center justify-center bg-[#0A0A0A] overflow-hidden px-6 md:px-12 pt-20">
      
      {/* Absolute Ambient Background Lights: Acid Lime glows */}
      <div className="absolute top-1/4 left-1/4 w-[35vw] h-[35vw] rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-[10%] w-[30deg] h-[40vw] rounded-full bg-brand-accent/3 blur-[130px] pointer-events-none" />
      
      {/* Background Graphic Lines simulating high-end molecular structure lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <line x1="10%" y1="0%" x2="10%" y2="100%" stroke="white" strokeWidth="0.5" strokeDasharray="5,15" />
          <line x1="50%" y1="0%" x2="50%" y2="100%" stroke="white" strokeWidth="0.5" strokeDasharray="5,20" />
          <line x1="90%" y1="0%" x2="90%" y2="100%" stroke="white" strokeWidth="0.5" strokeDasharray="5,15" />
        </svg>
      </div>

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side Content - Playfair Bold & Italic Accent */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center space-y-8"
        >
          {/* Micro Capitalized Badge */}
          <motion.div variants={itemVariants} className="flex items-center space-x-3">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent animate-pulse" />
            <span className="font-condensed text-xs font-semibold uppercase tracking-[0.3em] text-brand-accent">
              Science-Backed Biological Wellness
            </span>
          </motion.div>

          {/* Grand Intensely Luxury Title */}
          <motion.h1 
            variants={itemVariants}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight uppercase"
          >
            WE OPTIMIZE <br />
            <span className="font-serif italic font-normal text-brand-accent tracking-tighter lowercase">cellular</span> <br />
            CHEMISTRY.
          </motion.h1>

          {/* Elegant Divider */}
          <motion.div variants={itemVariants} className="w-16 h-[1px] bg-brand-accent/40" />

          {/* Luxury Description (16-17px, line height 1.6, Inter Regular 400) */}
          <motion.p 
            variants={itemVariants}
            className="font-sans text-[16px] md:text-[17px] text-zinc-300 font-normal max-w-lg leading-[1.6]"
          >
            Achieving health goals requires understanding your body's unique metadata. We bridge the gap between complex biochemical science and daily intake templates.
          </motion.p>

          {/* Dual Action CTA Buttons (Barlow Condensed, Capitalized) */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4"
          >
            <a 
              href={WHATSAPP_LINK} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-3 bg-brand-accent hover:bg-brand-accent/90 text-black px-8 py-4 font-condensed text-xs font-semibold uppercase tracking-wider rounded-full shadow-lg hover:shadow-brand-accent/20 transition-all duration-400 hover:-translate-y-0.5"
            >
              <MessageSquare size={14} />
              <span>Consult Concierge</span>
            </a>
            
            <button 
              onClick={onExploreClick}
              className="group flex items-center justify-center gap-2 border border-white/10 bg-[#1C1C1C] hover:bg-[#1C1C1C]/80 text-white px-8 py-4 font-condensed text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-400"
            >
              <span>Explore Drink Catalog</span>
              <ArrowDown size={13} className="text-zinc-400 group-hover:text-brand-accent group-hover:translate-y-0.5 transition-all duration-300" />
            </button>
          </motion.div>
        </motion.div>

        {/* Right Side Visual - High Contrast Low-Light Photo Trigger */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative"
        >
          {/* Decorative Corner Bracket Markers */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-brand-accent/40 pointer-events-none z-10" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-brand-accent/40 pointer-events-none z-10" />

          {/* Absolute Glow behind container */}
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-accent/10 to-brand-accent/5 opacity-30 blur-2xl pointer-events-none" />

          {/* The main picture in low key photography */}
          <div className="relative bg-zinc-950/80 border border-white/5 rounded-xl aspect-[4/5] overflow-hidden group">
            <img 
              src="https://i.postimg.cc/FKnczXC3/Gemini-Generated-Image-oeho63oeho63oeho.png" 
              alt="Premium Nutrition Flask Concept" 
              className="w-full h-full object-cover group-hover:scale-105 transition-all duration-[2000ms] ease-out"
              referrerPolicy="no-referrer"
            />
            
            {/* Absolute Text Banner */}
            <div className="absolute bottom-6 left-6 right-6 p-6 bg-[#0A0A0A]/90 backdrop-blur-md border border-white/5 rounded-lg">
              <span className="font-condensed text-xs font-semibold text-brand-accent uppercase tracking-[0.2em] block mb-1">
                Clinical Reference No.755
              </span>
              <h3 className="font-serif text-xl font-bold text-white uppercase tracking-wider">
                Liquid Meal Replacement
              </h3>
              <p className="font-sans text-xs text-zinc-400 mt-2 font-light">
                High-absorption protein, engineered carbs, and 28 cellular-defense vitamins.
              </p>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Extreme Bottom Scroll Down indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40 hover:opacity-100 transition-opacity cursor-pointer" onClick={onExploreClick}>
        <span className="font-condensed text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">Scroll Journey</span>
        <ArrowDown size={11} className="text-zinc-500 animate-bounce" />
      </div>
    </section>
  );
}
