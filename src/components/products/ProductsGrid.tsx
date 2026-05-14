'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
import ProductCard from './ProductCard';
import {
  products,
  productCategories,
  type ProductCategory,
} from '@/lib/products';

export default function ProductsGrid() {
  const [category, setCategory] = useState<ProductCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const inCat = category === 'All' || p.category === category;
      if (!inCat) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.tagline} ${p.category} ${p.description} ${p.ingredients
        .map((i) => i.name)
        .join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [category, query]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 mb-8">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-500"
          />
          <input
            type="search"
            placeholder="Search products, ingredients…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-full bg-white border border-brand-100 pl-9 pr-4 py-2.5 text-sm placeholder:text-ink-500 focus:border-brand-400 outline-none text-ink-900"
            aria-label="Search products"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {productCategories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`rounded-full px-3.5 py-1.5 text-sm border transition-colors cursor-pointer ${
                category === c
                  ? 'bg-brand-600 border-brand-600 text-white shadow-glow-brand'
                  : 'bg-white border-brand-100 text-ink-700 hover:border-brand-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="text-xs font-mono uppercase tracking-[0.18em] text-ink-500 mb-6">
        Showing {filtered.length} of {products.length}
      </div>

      <AnimatePresence mode="popLayout">
        {filtered.length > 0 ? (
          <motion.ul
            layout
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filtered.map((p, i) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <ProductCard product={p} index={i} />
              </motion.li>
            ))}
          </motion.ul>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl border border-dashed border-brand-200 bg-white p-12 text-center"
          >
            <p className="text-ink-700">
              No products match{' '}
              <span className="font-mono text-ink-900">
                {query || category}
              </span>
              .
            </p>
            <button
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium bg-brand-600 text-white hover:bg-brand-700 cursor-pointer"
            >
              Clear filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
