/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, ShieldCheck, Heart } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ScrollAdventure from './components/ScrollAdventure';
import ProductSection from './components/ProductSection';
import StickyFeatureSection from './components/StickyFeatureSection';
import CategoryList from './components/CategoryList';
import CTAWithVerticalMarquee from './components/CTAWithVerticalMarquee';
import BlogSection from './components/BlogSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [isLoading, setIsLoading] = useState(true);

  // Micro-loader to simulate high-end boutique brand loading sequence
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Elite navigation handler with smooth momentum scroll targeting anchors
  const handlePageChange = (pageId: string) => {
    setActivePage(pageId);
    
    // Maps navigations to targeted viewport selectors
    let targetSelector = '';
    if (pageId === 'home') targetSelector = '#hero-cinematic';
    else if (pageId === 'drinks') targetSelector = '#product-immersive-showcase';
    else if (pageId === 'plans') targetSelector = '#wellness-plans-blueprint';
    else if (pageId === 'benefits') targetSelector = '#benefits-pillars';
    else if (pageId === 'blog') targetSelector = '#wellness-science-blog';

    const targetElement = document.querySelector(targetSelector);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Continuous tracking of viewport intersections to highlight active nav link dynamically
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 300;
      
      const sections = [
        { id: 'drinks', selector: '#product-immersive-showcase' },
        { id: 'plans', selector: '#wellness-plans-blueprint' },
        { id: 'benefits', selector: '#benefits-pillars' },
        { id: 'blog', selector: '#wellness-science-blog' }
      ];

      for (const section of sections) {
        const el = document.querySelector(section.selector) as HTMLElement;
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActivePage(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-black text-white relative min-h-screen">
      
      {/* High-End Boutique Intro Loading Sequence */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 bg-black z-[9999] flex flex-col items-center justify-center space-y-6"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.0, ease: "easeOut" }}
              className="flex items-center space-x-3 mb-1"
            >
              <span className="font-mono text-xs tracking-[0.4em] text-brand-accent uppercase border border-brand-accent/20 px-2 py-1 rounded">
                N.B.
              </span>
            </motion.div>

            <motion.h1 
              initial={{ letterSpacing: "0.2em", opacity: 0 }}
              animate={{ letterSpacing: "0.05em", opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="font-editorial text-3xl md:text-5xl tracking-wide text-white"
            >
              NUTRITION <span className="font-serif italic text-brand-gold">Bank</span>
            </motion.h1>

            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "120px" }}
              transition={{ delay: 0.5, duration: 1.0, ease: "easeInOut" }}
              className="h-[1px] bg-brand-accent"
            />

            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.4, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-400"
            >
              Bridging Biochemistry & Sovereign Health
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Narrative Site Layout */}
      {!isLoading && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0 }}
          className="relative"
        >
          {/* Header Bar */}
          <Navbar 
            currentPage={activePage} 
            onPageChange={handlePageChange} 
          />

          {/* Cinematic Hero */}
          <HeroSection 
            onExploreClick={() => handlePageChange('drinks')} 
          />

          {/* Liquid Formulations Product Reveals */}
          <ProductSection />

          {/* Stepper Chronological Split-Scroll Narrative */}
          <ScrollAdventure />

          {/* Stackable Personalization Blueprints Cards */}
          <StickyFeatureSection />

          {/* Category Pillar Cards with Corner Brackets */}
          <CategoryList />

          {/* Interactive Marquee Call-To-Action Banner */}
          <CTAWithVerticalMarquee 
            onFormulationsClick={() => handlePageChange('drinks')} 
          />

          {/* Scientific Blog Article Showcase */}
          <BlogSection />

          {/* Accordion Decoded FAQs */}
          <FaqSection />

          {/* Minimalist Foot Block & Developer Signature Backlink */}
          <Footer 
            onPageChange={handlePageChange} 
          />

        </motion.div>
      )}

    </div>
  );
}
