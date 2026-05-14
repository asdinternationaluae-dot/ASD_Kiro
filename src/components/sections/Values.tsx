'use client';

import { motion } from 'framer-motion';
import { Atom, ShieldCheck, Sparkles } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { site } from '@/lib/site';

const icons = [Atom, ShieldCheck, Sparkles];

export default function Values() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-aurora-medical opacity-50 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 items-start">
          <SectionHeading
            eyebrow="ASD Aims & Values"
            title="Dedicated to advancing human health."
            description="ASD International Medical Requisites LLC is a leading medical company based in the UAE, with ambitious plans to expand across the GCC and Middle East. Our unwavering commitment to quality means patients in our region receive nothing but the best service and care."
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-slate-300/85 leading-relaxed text-base md:text-lg lg:mt-16"
          >
            We develop and deliver innovative, science-backed nutritional
            supplements that bridge the gap between pharmaceutical rigor and
            natural wellness — using pharmaceutical-grade ingredients and
            advanced delivery systems including chelation and sustained-release
            technology, formulated by medical experts.
          </motion.p>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {site.values.map((v, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.li
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="group relative rounded-2xl glass p-6 hover:bg-white/[0.06] transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-to-br from-cyan-300/20 to-mint-300/20 text-cyan-300 border border-cyan-300/20">
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <span className="text-xs font-mono uppercase tracking-[0.18em] text-cyan-300/80">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold tracking-tight">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300/80 leading-relaxed">
                  {v.body}
                </p>
                <span className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
