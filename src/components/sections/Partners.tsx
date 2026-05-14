'use client';

import { motion } from 'framer-motion';
import SectionHeading from '@/components/ui/SectionHeading';

const partners = [
  'MedRx Health',
  'Gulf Pharma Distributors',
  'BioCore Labs',
  'Sahel Medical',
  'Khalifa Hospital',
  'Levant Wellness',
  'Crescent Pharmacy',
  'Atlas Clinical',
];

export default function Partners() {
  return (
    <section id="partners" className="relative py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Trusted by"
          title="Partners across the GCC and Middle East."
          description="From hospitals and clinics to specialty pharmacies and distributors — healthcare leaders rely on ASD International for pharmaceutical-grade nutrition."
          align="center"
        />

        <div className="mt-12 marquee-mask">
          <div className="flex gap-4 animate-marquee whitespace-nowrap">
            {[...partners, ...partners, ...partners].map((p, i) => (
              <motion.div
                key={`${p}-${i}`}
                whileHover={{ y: -2 }}
                className="glass rounded-2xl px-6 py-5 min-w-[230px] text-center"
              >
                <div className="font-display text-base font-medium tracking-tight">
                  {p}
                </div>
                <div className="mt-1 text-[11px] font-mono uppercase tracking-[0.18em] text-cyan-300/70">
                  Strategic Partner
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
