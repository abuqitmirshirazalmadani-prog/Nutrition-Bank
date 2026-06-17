/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUp, Instagram, Twitter, Mail, HelpCircle, Phone, MapPin } from 'lucide-react';
import { PHONE_NUMBER, WHATSAPP_LINK } from '../data';

interface FooterProps {
  onPageChange: (page: string) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] text-zinc-500 font-sans text-xs pt-20 pb-12 border-t border-white/5 px-6 md:px-12">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Top Segment containing Branding, Links, and Contact */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand segment */}
          <div className="space-y-6 md:col-span-1">
            <span className="font-serif text-xl font-bold tracking-wide text-white uppercase block">
              NUTRITION <span className="font-serif italic text-brand-accent text-2xl font-normal">Bank</span>
            </span>
            <p className="font-sans text-xs text-zinc-500 font-light leading-relaxed max-w-sm">
              We translate physiological biochemical science into premium liquid formulations and metabolic blueprints to sustain superior daily vigor.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a href="#" className="hover:text-brand-accent transition-colors p-2 bg-zinc-950/40 rounded-full border border-white/5" aria-label="Find us on Twitter">
                <Twitter size={14} />
              </a>
              <a href="#" className="hover:text-brand-accent transition-colors p-2 bg-zinc-950/40 rounded-full border border-white/5" aria-label="Find us on Instagram">
                <Instagram size={14} />
              </a>
              <a href={`mailto:abuqitmirshirazalmadani@gmail.com`} className="hover:text-brand-accent transition-colors p-2 bg-zinc-950/40 rounded-full border border-white/5" aria-label="Send us an Email">
                <Mail size={14} />
              </a>
            </div>
          </div>

          {/* Quick Page Links */}
          <div className="space-y-4">
            <span className="font-condensed text-xs font-semibold uppercase tracking-[0.3em] text-white block">
              The Navigation
            </span>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => onPageChange('drinks')} className="hover:text-brand-accent transition-colors text-left font-light font-sans">
                  Liquid Formulations
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('plans')} className="hover:text-brand-accent transition-colors text-left font-light font-sans">
                  Wellness Plans
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('benefits')} className="hover:text-brand-accent transition-colors text-left font-light font-sans">
                  Health Benefits
                </button>
              </li>
              <li>
                <button onClick={() => onPageChange('blog')} className="hover:text-brand-accent transition-colors text-left font-light font-sans">
                  Scientific Blog
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact Metrics */}
          <div className="space-y-4">
            <span className="font-condensed text-xs font-semibold uppercase tracking-[0.3em] text-white block">
              The Concierge
            </span>
            <ul className="space-y-3 font-light text-zinc-500">
              <li className="flex items-start gap-2.5">
                <Phone size={13} className="text-zinc-[#1C1C1C] mt-0.5" />
                <div>
                  <p className="font-condensed text-[10px] uppercase text-zinc-600 font-semibold tracking-wider">Whatsapp Support</p>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-all text-xs font-sans tracking-wide">
                    {PHONE_NUMBER}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={13} className="text-zinc-[#1C1C1C] mt-0.5" />
                <div>
                  <p className="font-condensed text-[10px] uppercase text-zinc-600 font-semibold tracking-wider">Headquarters</p>
                  <p className="text-xs font-sans">Meticulous Heights, Suite 10, Lahore</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Regulatory Disclaimer */}
          <div className="space-y-4">
            <span className="font-condensed text-xs font-semibold uppercase tracking-[0.3em] text-white block">
              FDA & Health Disclaimer
            </span>
            <p className="font-sans text-[10px] text-zinc-600 font-light leading-relaxed">
              * The solutions, personalized formulations, and dietary consultations offered by Nutrition Bank are intended for wellness optimization. Speak to your general practitioner before altering therapeutic regimes.
            </p>
          </div>

        </div>

        {/* Bottom Segment containing copyright, scroll to top trigger, and signature badge */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="font-sans text-[10px] text-zinc-600">
            © {new Date().getFullYear()} Nutrition Bank Inc. All rights reserved globally.
          </p>

          {/* Majestic Back-To-Top Button */}
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-2 font-condensed text-xs font-semibold uppercase tracking-wider text-zinc-500 hover:text-brand-accent transition-colors group"
          >
            <span>Ascend to Zenith</span>
            <span className="p-1.5 rounded-full border border-zinc-800 bg-zinc-950 text-zinc-500 group-hover:text-black group-hover:bg-brand-accent group-hover:border-brand-accent transition-colors duration-300">
              <ArrowUp size={11} />
            </span>
          </button>

          {/* Brand Signature Badge - MUST BE DEVELOPED BY AbuQitmirLabs.tech with custom color styling */}
          <a
            href="https://AbuQitmirLabs.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-condensed text-[11px] uppercase tracking-wider border border-brand-accent/20 hover:border-brand-accent bg-[#1C1C1C] px-4 py-2 rounded-full text-zinc-400 hover:text-brand-accent transition-all duration-400 group shadow-lg"
          >
            <span className="h-1 w-1 rounded-full bg-brand-accent group-hover:scale-130 transition-transform" />
            <span>Developed by <b className="font-bold text-white group-hover:text-brand-accent">AbuQitmirLabs.tech</b></span>
          </a>
        </div>

      </div>
    </footer>
  );
}
