'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Pill } from 'lucide-react';
import { site } from '@/lib/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/5 bg-ink-900/70 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between">
          <a
            href="#home"
            className="flex items-center gap-2.5 group cursor-pointer"
            aria-label="ASD International home"
          >
            <span className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-cyan-300 to-mint-300 text-ink-900 shadow-glow">
              <Pill size={18} strokeWidth={2.4} />
            </span>
            <span className="font-display text-base font-semibold tracking-tight">
              ASD <span className="text-cyan-300">International</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 text-sm text-slate-300 hover:text-white rounded-full hover:bg-white/5 transition-colors cursor-pointer"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium bg-white/5 border border-white/10 hover:border-cyan-300/40 hover:bg-cyan-300/10 transition-colors cursor-pointer"
          >
            Get in touch
            <span className="h-1.5 w-1.5 rounded-full bg-mint-300 animate-pulseRing" />
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg hover:bg-white/5 cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4 border-t border-white/5 mt-2"
          >
            <div className="flex flex-col py-2">
              {site.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-lg cursor-pointer"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </div>
    </motion.header>
  );
}
