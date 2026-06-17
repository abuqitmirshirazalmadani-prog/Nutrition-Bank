/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X, ArrowUpRight, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { WHATSAPP_LINK } from '../data';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Core navigation links matching the requested page architecture
  const navLinks = [
    { name: 'Our Drinks', id: 'drinks' },
    { name: 'Wellness Plans', id: 'plans' },
    { name: 'Health Benefits', id: 'benefits' },
    { name: 'Science Blog', id: 'blog' },
  ];

  return (
    <nav id="navbar-main" className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/5 px-6 md:px-12 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div 
          onClick={() => onPageChange('home')}
          className="flex items-center cursor-pointer group"
        >
          <span className="font-condensed text-xs font-semibold tracking-[0.2em] text-brand-accent mr-3 border border-brand-accent/30 px-1.5 py-0.5 rounded">
            N.B.
          </span>
          <span className="font-serif text-2xl font-bold tracking-wide text-white transition-colors duration-400">
            NUTRITION <span className="font-serif italic font-normal text-brand-accent">Bank</span>
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onPageChange(link.id)}
              className={`font-condensed text-sm font-semibold uppercase tracking-widest hover-underline-animated py-1 transition-colors duration-300 ${
                currentPage === link.id ? 'text-brand-accent' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Action Button: WhatsApp CTA */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 font-condensed text-xs font-semibold tracking-widest uppercase border border-brand-accent/20 hover:border-brand-accent/80 bg-brand-accent/5 hover:bg-brand-accent/15 px-5 py-2.5 rounded-full transition-all duration-500 hover:scale-102"
          >
            <MessageSquare size={13} className="text-brand-accent group-hover:rotate-12 transition-transform duration-300" />
            <span>Consult Concierge</span>
            <ArrowUpRight size={12} className="text-zinc-500 group-hover:text-brand-accent transition-colors duration-300" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden flex items-center gap-3">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center p-2.5 rounded-full bg-brand-accent text-black hover:bg-brand-accent/80 transition-colors"
            title="Contact on WhatsApp"
            style={{ minWidth: '44px', minHeight: '44px' }}
          >
            <MessageSquare size={18} />
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-zinc-400 hover:text-white p-2.5 focus:outline-none"
            aria-label="Toggle navigation menu"
            style={{ minWidth: '44px', minHeight: '44px' }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation (Side-Drawer on compact devices) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-4/5 max-w-sm h-screen bg-[#0A0A0A] border-l border-white/10 z-[60] p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-8 border-b border-white/5">
                <span className="font-serif text-lg font-bold tracking-wider text-white">
                  NUTRITION <span className="font-serif italic font-normal text-brand-accent">Bank</span>
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-zinc-400 hover:text-white p-3"
                  style={{ minWidth: '44px', minHeight: '44px' }}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col space-y-6 mt-10">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      onPageChange(link.id);
                      setIsOpen(false);
                    }}
                    className={`font-condensed text-2xl uppercase text-left tracking-wider font-semibold ${
                      currentPage === link.id ? 'text-brand-accent' : 'text-zinc-400'
                    }`}
                    style={{ minHeight: '44px' }}
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6 pb-6">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 font-condensed text-xs font-semibold uppercase tracking-widest bg-brand-accent text-black py-4 rounded-xl transition-colors duration-300"
                style={{ minHeight: '48px' }}
              >
                <MessageSquare size={16} />
                <span>WhatsApp Consult</span>
                <ArrowUpRight size={14} />
              </a>

              <div className="text-center">
                <p className="font-condensed text-xs uppercase tracking-widest text-zinc-600 font-semibold">
                  Concierge Hotline
                </p>
                <p className="font-condensed text-sm font-semibold text-zinc-400 mt-1 tracking-wider">
                  +92 311 3813341
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop overlay for mobile drawer */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)} 
          className="fixed inset-0 bg-black/60 z-50 md:hidden"
        />
      )}
    </nav>
  );
}
