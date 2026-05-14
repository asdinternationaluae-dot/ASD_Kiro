'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ShieldCheck, FlaskConical, Microscope } from 'lucide-react';
import Button from '@/components/ui/Button';

const DnaHelix = dynamic(() => import('@/components/three/DnaHelix'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center">
      <div className="h-32 w-32 rounded-full border border-cyan-300/20 animate-pulseRing" />
    </div>
  ),
});

const trustBadges = [
  { icon: ShieldCheck, label: 'Premium Quality' },
  { icon: FlaskConical, label: 'Clinically Proven' },
  { icon: Microscope, label: 'Patented Formulas' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-24 md:pt-28"
    >
      {/* Backdrop layers */}
      <div className="absolute inset-0 bg-aurora-medical pointer-events-none" />
      <div
        className="absolute inset-0 bg-grid-faint bg-grid-32 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] animate-gridDrift pointer-events-none"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pb-16 md:pb-24">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 z-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-[0.22em] text-cyan-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-mint-300 shadow-[0_0_12px_2px_rgba(61,230,176,0.7)]" />
              ASD International Medical Requisites LLC
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-6 font-display text-5xl sm:text-6xl md:text-7xl font-semibold leading-[0.98] tracking-tight"
            >
              Innovation
              <br />
              for your{' '}
              <span className="text-gradient">health.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="mt-6 max-w-xl text-base md:text-lg text-slate-300/85 leading-relaxed"
            >
              Pharmaceutical-grade nutritional supplements engineered for
              maximum bioavailability. Developed by medical experts in
              Abu&nbsp;Dhabi. Trusted across the GCC and Middle&nbsp;East.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button
                onClick={() => {
                  document
                    .getElementById('products')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Explore products
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  document
                    .getElementById('contact')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Contact us
              </Button>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="mt-10 grid grid-cols-3 gap-3 max-w-lg"
            >
              {trustBadges.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="glass rounded-xl px-3 py-3 flex items-center gap-2.5"
                >
                  <span className="grid place-items-center h-8 w-8 rounded-lg bg-cyan-300/15 text-cyan-300">
                    <Icon size={16} strokeWidth={2.2} />
                  </span>
                  <span className="text-xs text-slate-200/90 leading-tight">
                    {label}
                  </span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* 3D Scene */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-square w-full max-w-[640px] mx-auto">
              <div className="absolute inset-6 rounded-full bg-cyan-300/10 blur-3xl" />
              <div className="absolute inset-0 rounded-full bg-mint-300/10 blur-3xl" />
              <div className="relative h-full w-full">
                <DnaHelix />
              </div>

              {/* HUD overlay readouts */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute top-6 left-2 sm:left-4 glass-strong rounded-lg px-3 py-2 text-xs font-mono"
              >
                <div className="text-cyan-300/70">BIO-AVAILABILITY</div>
                <div className="text-base text-mint-300">98.4%</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.75, duration: 0.6 }}
                className="absolute bottom-10 right-2 sm:right-6 glass-strong rounded-lg px-3 py-2 text-xs font-mono"
              >
                <div className="text-cyan-300/70">SUSTAINED RELEASE</div>
                <div className="text-base text-cyan-300">8.0 hrs</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="absolute top-1/2 right-4 sm:right-8 -translate-y-1/2 glass-strong rounded-lg px-3 py-2 text-xs font-mono"
              >
                <div className="text-cyan-300/70">QC PASS</div>
                <div className="text-base text-mint-300">batch 2026·14</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom hairline */}
      <div className="hairline" />
    </section>
  );
}
