'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Beaker } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { products as allProducts, getFeaturedProducts } from '@/lib/products';

const PillScene = dynamic(() => import('@/components/three/PillScene'), {
  ssr: false,
  loading: () => (
    <div className="grid place-items-center h-full">
      <div className="h-16 w-16 rounded-full border border-cyan-300/30 animate-pulseRing" />
    </div>
  ),
});

const featured = getFeaturedProducts();

export default function Products() {
  const [active, setActive] = useState(0);
  const product = featured[active];

  function next() {
    setActive((i) => (i + 1) % featured.length);
  }
  function prev() {
    setActive((i) => (i - 1 + featured.length) % featured.length);
  }

  return (
    <section id="products" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Our Portfolio"
            title="Featured supplements."
            description="Explore our most popular science-backed formulas, designed to support every stage of your health journey."
          />
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={prev}
              aria-label="Previous product"
              className="grid place-items-center h-11 w-11 rounded-full border border-white/10 hover:border-cyan-300/40 hover:bg-cyan-300/10 transition-colors cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Next product"
              className="grid place-items-center h-11 w-11 rounded-full border border-white/10 hover:border-cyan-300/40 hover:bg-cyan-300/10 transition-colors cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Featured carousel */}
        <div className="grid gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative rounded-3xl glass-strong holo-border overflow-hidden min-h-[420px]">
            <div className="absolute inset-0 bg-aurora-medical" />
            <AnimatePresence mode="wait">
              <motion.div
                key={product.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <PillScene accent={product.accent} />
              </motion.div>
            </AnimatePresence>

            <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300/80">
                {product.form}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-mint-300/80">
                {String(active + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={product.slug}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl glass p-7 md:p-9 h-full"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-cyan-200">
                  Featured · {product.category}
                </span>
                <h3 className="mt-5 font-display text-3xl md:text-4xl font-semibold tracking-tight">
                  {product.name}
                </h3>
                <p className="mt-2 text-cyan-300/90 text-sm">
                  {product.tagline}
                </p>
                <p className="mt-5 text-slate-300/85 leading-relaxed">
                  {product.description}
                </p>

                <div className="mt-7 grid gap-5 md:grid-cols-2">
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-cyan-300/70 mb-2 font-mono">
                      Active ingredients
                    </div>
                    <ul className="space-y-1.5 text-sm text-slate-200/90">
                      {product.ingredients.map((ing) => (
                        <li key={ing} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-cyan-300/70 mb-2 font-mono">
                      Key benefits
                    </div>
                    <ul className="space-y-1.5 text-sm text-slate-200/90">
                      {product.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint-300" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* All products grid */}
        <div className="mt-16">
          <div className="flex items-center gap-2 mb-6">
            <Beaker size={16} className="text-cyan-300" />
            <h3 className="font-display text-lg font-medium tracking-tight">
              Full catalogue
            </h3>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {allProducts.map((p, i) => (
              <motion.li
                key={p.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
                className="group rounded-2xl glass p-5 hover:bg-white/[0.06] transition-colors cursor-default"
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      p.accent === 'cyan'
                        ? 'bg-cyan-300 shadow-[0_0_10px_2px_rgba(31,207,255,0.5)]'
                        : p.accent === 'mint'
                          ? 'bg-mint-300 shadow-[0_0_10px_2px_rgba(61,230,176,0.5)]'
                          : 'bg-navy-400 shadow-[0_0_10px_2px_rgba(59,110,224,0.5)]'
                    }`}
                  />
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400">
                    {p.form}
                  </span>
                </div>
                <div className="text-xs uppercase tracking-[0.16em] text-cyan-300/70 font-mono">
                  {p.category}
                </div>
                <div className="font-display text-base font-semibold mt-1 tracking-tight">
                  {p.name}
                </div>
                <p className="text-sm text-slate-300/75 mt-2 leading-relaxed line-clamp-2">
                  {p.tagline}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
