'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Product } from '@/lib/products';

export default function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const isBrand = product.accent === 'brand';
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.4) }}
    >
      <Link
        href={`/products/${product.slug}`}
        className="group block rounded-2xl bg-white border border-brand-100 hover:border-brand-200 shadow-card hover:shadow-glow-brand transition-all cursor-pointer overflow-hidden h-full"
      >
        <div className="relative aspect-[4/3] bg-aurora-light overflow-hidden">
          <div
            className={`absolute inset-0 ${
              isBrand ? 'bg-brand-50/60' : 'bg-leaf-50/60'
            } opacity-0 group-hover:opacity-100 transition-opacity`}
          />
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 25vw"
            className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
          />
          <span
            className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.16em] border ${
              isBrand
                ? 'bg-brand-50 border-brand-200 text-brand-700'
                : 'bg-leaf-50 border-leaf-200 text-leaf-700'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isBrand ? 'bg-brand-600' : 'bg-leaf-500'
              }`}
            />
            {product.category}
          </span>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-semibold tracking-tight text-ink-900">
              {product.name}
            </h3>
            <ArrowUpRight
              size={16}
              className="text-ink-500 group-hover:text-brand-600 transition-colors mt-1 shrink-0"
            />
          </div>
          <p className="mt-1.5 text-sm text-ink-700 leading-relaxed line-clamp-2">
            {product.tagline}
          </p>
          <div className="mt-4 pt-4 border-t border-brand-100 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-ink-500">
            <span>{product.form}</span>
            {product.packSize ? (
              <span className="text-ink-700">{product.packSize}</span>
            ) : null}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
