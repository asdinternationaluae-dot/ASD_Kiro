'use client';

import { motion } from 'framer-motion';
import Counter from '@/components/ui/Counter';
import { site } from '@/lib/site';

export default function Stats() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="absolute inset-x-0 top-0 hairline" />
      <div className="absolute inset-x-0 bottom-0 hairline" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {site.stats.map((s, i) => (
            <motion.li
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="rounded-2xl bg-white border border-brand-100 p-7 shadow-card relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-brand-100/60 blur-2xl" />
              <div className="font-display text-5xl md:text-6xl font-semibold leading-none tracking-tight">
                <span className="text-gradient">
                  <Counter value={s.value} suffix={s.suffix} />
                </span>
              </div>
              <div className="mt-3 text-sm text-ink-700">{s.label}</div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
