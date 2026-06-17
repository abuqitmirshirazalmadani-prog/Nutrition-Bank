/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'framer-motion';
import { Calendar, Clock, Sparkles, BookOpen, MessageSquare, ArrowUpRight } from 'lucide-react';
import { BLOG_ARTICLES, WHATSAPP_LINK } from '../data';

export default function BlogSection() {
  const article = BLOG_ARTICLES[0];

  return (
    <section id="wellness-science-blog" className="bg-[#0A0A0A] text-white py-24 px-6 md:px-12 border-b border-white/5">
      <div className="max-w-4xl mx-auto space-y-16">
        
        {/* Editorial Subheader */}
        <div className="text-center">
          <span className="font-condensed text-xs font-semibold uppercase tracking-[0.4em] text-brand-accent block mb-3">
            Pure Scientific Thought
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold uppercase tracking-tight text-white leading-tight">
            NUTRITIONAL <span className="font-serif italic font-normal text-brand-accent tracking-normal lowercase">journal</span>
          </h2>
          <p className="font-sans text-[16px] md:text-[17px] text-zinc-400 max-w-sm mx-auto mt-4 font-normal leading-[1.6]">
            Insights bridging complex cellular biochemistry and daily lifestyle application.
          </p>
        </div>

        {/* Epic Main Article Container - Styled beautifully like an upscale editorial print */}
        <article className="border border-white/5 rounded-2xl overflow-hidden bg-[#0A0A0A] shadow-2xl relative">
          
          {/* Cover Image of the highest luxury standard */}
          <div className="aspect-[16/7] w-full overflow-hidden relative">
            <img 
              src={article.imageUrl} 
              alt={article.title} 
              className="w-full h-full object-cover transition-all duration-[1500ms]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
            
            {/* Absolute badge */}
            <div className="absolute top-4 left-4 bg-brand-accent text-black font-condensed text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded">
              {article.category}
            </div>
          </div>

          <div className="p-8 md:p-12 space-y-8">
            
            {/* Metadata timeline details */}
            <div className="flex flex-wrap items-center gap-6 font-condensed text-xs font-semibold uppercase tracking-wider text-zinc-500 border-b border-white/5 pb-6">
              <span className="flex items-center gap-2">
                <Calendar size={12} className="text-brand-accent" />
                {article.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={12} className="text-brand-accent" />
                {article.readTime}
              </span>
              <span className="flex items-center gap-2">
                <BookOpen size={12} className="text-brand-accent" />
                Science Vetted
              </span>
            </div>

            {/* Cinematic Article Title */}
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-white leading-tight uppercase">
              {article.title}
            </h1>

            {/* Main content body broken into gorgeous editorial lines */}
            <div className="font-sans text-[16px] md:text-[17px] text-zinc-300 font-normal leading-[1.6] space-y-6">
              {article.content.map((paragraph, pIdx) => {
                // Formatting sub-titles or numbered pillars with color highlights
                const isHeading = paragraph.startsWith('The Pillars') || paragraph.startsWith('Personalized Nutrition') || paragraph.startsWith('strategic design') || paragraph.startsWith('Assessment:');
                const isPillar = paragraph.startsWith('1.') || paragraph.startsWith('2.') || paragraph.startsWith('3.');
                const isActionable = paragraph.startsWith('Ready to Optimize');

                if (isHeading) {
                  return (
                    <h3 key={pIdx} className="font-serif text-xl md:text-2xl font-bold text-white uppercase tracking-wide pt-4 text-brand-accent">
                      {paragraph}
                    </h3>
                  );
                }

                if (isPillar) {
                  const [title, desc] = paragraph.split(':');
                  return (
                    <div key={pIdx} className="p-5 border border-white/5 bg-[#1C1C1C]/40 rounded-xl space-y-1.5 hover:border-brand-accent/20 transition-all">
                      <span className="font-condensed text-[13px] text-brand-accent uppercase font-bold tracking-wider block">
                        {title}
                      </span>
                      <p className="font-sans text-[15px] sm:text-[16px] leading-[1.6] text-zinc-400 font-normal">
                        {desc ? desc.trim() : ""}
                      </p>
                    </div>
                  );
                }

                if (isActionable) {
                  return (
                    <div key={pIdx} className="p-8 border border-brand-accent/20 bg-[#1C1C1C]/45 rounded-2xl relative overflow-hidden mt-8">
                      <div className="absolute top-2 right-2 opacity-10">
                        <Sparkles size={100} className="text-brand-accent" />
                      </div>
                      <h4 className="font-serif text-2xl font-bold text-white uppercase tracking-wider mb-2">
                        Ready to Optimize Your Health?
                      </h4>
                      <p className="font-sans text-[15px] sm:text-[16px] leading-[1.6] text-zinc-300 font-normal mb-6">
                        Your body is the most sophisticated machine you will ever own. It deserves the best fuel and a strategy built specifically for its needs. At Nutrition Bank, we are committed to turning your health goals into your daily reality.
                      </p>
                      <a 
                        href={`${WHATSAPP_LINK}&text=Hi%20Nutrition%20Bank,%20I'm%20ready%20to%20build%20my%20personalized%20nutrition%20plan.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 bg-brand-accent hover:bg-brand-accent/90 text-black px-6 py-3 font-condensed text-xs font-semibold uppercase tracking-widest rounded-full transition-all duration-300 shadow-md"
                      >
                        <MessageSquare size={13} />
                        <span>Consult Our Strategists</span>
                        <ArrowUpRight size={12} />
                      </a>
                    </div>
                  );
                }

                return (
                  <p key={pIdx} className="leading-[1.6]">
                    {paragraph}
                  </p>
                );
              })}
            </div>

          </div>
        </article>

      </div>
    </section>
  );
}
