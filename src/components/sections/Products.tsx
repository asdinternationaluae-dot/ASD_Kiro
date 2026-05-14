'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { products as allProducts, getFeaturedProducts } from '@/lib/products';

const PillScene = dynamic(() => import('@/components/three/PillScene'), {
  ssr: false,
  loading: () => (
    <div className="grid place-items-center h-full">
      <div className="h-16 w-16 rounded-full border border-brand-200 animate-pulseRing" />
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
    <section id="products-preview" className="relative py-24 md:py-32">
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
              className="grid place-items-center h-11 w-11 rounded-full bg-white border border-brand-100 hover:border-brand-300 hover:bg-brand-50 transition-colors cursor-pointer text-ink-700"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Next product"
              className="grid place-items-center h-11 w-11 rounded-full bg-white border border-brand-100 hover:border-brand-300 hover:bg-brand-50 transition-colors cursor-pointer text-ink-700"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Featured carousel */}
        <div className="grid gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative rounded-3xl bg-white border border-brand-100 shadow-card holo-border overflow-hidden min-h-[460px]">
            <div className="absolute inset-0 bg-aurora-light opacity-70" />

            <AnimatePresence mode="wait">
              <motion.div
                key={`img-${product.slug}`}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.04, y: -12 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 grid place-items-center p-8"
              >
                <div className="relative w-full h-full max-w-md">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 80vw, 32vw"
                    className="object-contain drop-shadow-[0_25px_60px_rgba(11,55,104,0.18)]"
                    priority
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Subtle 3D capsule in corner */}
            <div className="absolute bottom-3 right-3 h-24 w-24 opacity-90 pointer-events-none">
              <PillScene accent={product.accent} />
            </div>

            <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-700 bg-white/80 rounded-full px-2.5 py-1 border border-brand-100">
                {product.form}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-leaf-600 bg-white/80 rounded-full px-2.5 py-1 border border-leaf-100">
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
                className="rounded-3xl bg-white border border-brand-100 shadow-card p-7 md:p-9 h-full"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-brand-700">
                  Featured · {product.category}
                </span>
                <h3 className="mt-5 font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink-900">
                  {product.name}
                </h3>
                <p className="mt-2 text-leaf-600 text-sm font-medium">
                  {product.tagline}
                </p>
                <p className="mt-5 text-ink-700 leading-relaxed">
                  {product.description}
                </p>

                <div className="mt-7 grid gap-5 md:grid-cols-2">
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-brand-600 mb-2 font-mono">
                      Active ingredients
                    </div>
                    <ul className="space-y-1.5 text-sm text-ink-800">
                      {product.ingredients.slice(0, 6).map((ing) => (
                        <li key={ing.name} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                          <span>
                            <span className="text-ink-900">{ing.name}</span>
                            <span className="text-ink-500"> · {ing.amount}</span>
                          </span>
                        </li>
                      ))}
                      {product.ingredients.length > 6 ? (
                        <li className="text-xs text-ink-500 pl-3.5">
                          +{product.ingredients.length - 6} more
                        </li>
                      ) : null}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.18em] text-brand-600 mb-2 font-mono">
                      Key benefits
                    </div>
                    <ul className="space-y-1.5 text-sm text-ink-800">
                      {product.benefits.slice(0, 4).map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf-500" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link
                  href={`/products/${product.slug}`}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:text-brand-800 cursor-pointer"
                >
                  See full product details
                  <ArrowUpRight size={14} />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Quick catalogue */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-lg font-medium tracking-tight text-ink-900">
              All products ({allProducts.length})
            </h3>
            <Link
              href="/products"
              className="text-sm font-medium text-brand-700 hover:text-brand-800 cursor-pointer inline-flex items-center gap-1.5"
            >
              View full catalogue <ArrowUpRight size={14} />
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {allProducts.slice(0, 8).map((p, i) => (
              <motion.li
                key={p.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
              >
                <Link
                  href={`/products/${p.slug}`}
                  className="group block rounded-2xl bg-white border border-brand-100 p-5 hover:border-brand-200 hover:shadow-card transition-all cursor-pointer h-full"
                >
                  <div className="relative h-28 mb-4 grid place-items-center bg-aurora-light rounded-xl overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.imageAlt}
                      width={160}
                      height={112}
                      className="object-contain max-h-24 transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.16em] text-brand-600 font-mono">
                    {p.category}
                  </div>
                  <div className="font-display text-base font-semibold mt-1 tracking-tight text-ink-900">
                    {p.name}
                  </div>
                  <p className="text-sm text-ink-600 mt-1.5 leading-relaxed line-clamp-2">
                    {p.tagline}
                  </p>
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
