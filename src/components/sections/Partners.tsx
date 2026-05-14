'use client';

import { motion } from 'framer-motion';
import { Globe2 } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { site } from '@/lib/site';

export default function Partners() {
  return (
    <section id="partners" className="relative py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Strategic Partners"
          title="A global network of pharmaceutical excellence."
          description="We collaborate with world-class manufacturers from the UK, Europe, and the USA to bring premium medical innovation and pharmaceutical excellence to the UAE and Middle East."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {site.partners.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-2xl bg-white border border-brand-100 p-6 shadow-card hover:shadow-glow-brand transition-shadow holo-border"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="grid place-items-center h-10 w-10 rounded-xl bg-brand-50 border border-brand-100 text-brand-600">
                  <Globe2 size={18} />
                </span>
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-brand-600">
                  {p.kind}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold tracking-tight text-ink-900">
                {p.name}
              </h3>
              <p className="text-sm text-leaf-600 font-medium">{p.country}</p>
              <p className="mt-3 text-sm text-ink-700 leading-relaxed">
                {p.blurb}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-14 max-w-3xl mx-auto text-center text-lg md:text-xl text-ink-800 italic leading-relaxed"
        >
          &ldquo;Our unwavering commitment to quality sets us apart, as we
          believe that patients in our region deserve nothing but the best
          service and care through our global network of excellence.&rdquo;
        </motion.blockquote>
      </div>
    </section>
  );
}
