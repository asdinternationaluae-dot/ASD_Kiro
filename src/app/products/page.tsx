import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import ProductsGrid from '@/components/products/ProductsGrid';
import SectionHeading from '@/components/ui/SectionHeading';
import { products } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Products — ASD International',
  description:
    'Explore the full ASD International product portfolio: pharmaceutical-grade nutritional supplements engineered for maximum bioavailability.',
};

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-aurora-light pointer-events-none" />
          <div
            className="absolute inset-0 bg-grid-faint bg-grid-32 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)] pointer-events-none"
            aria-hidden
          />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-16 md:py-24">
            <nav
              className="text-xs font-mono uppercase tracking-[0.18em] text-ink-500 mb-6"
              aria-label="Breadcrumb"
            >
              <Link
                href="/"
                className="hover:text-brand-700 transition-colors cursor-pointer"
              >
                Home
              </Link>{' '}
              · <span className="text-brand-700">Products</span>
            </nav>

            <SectionHeading
              eyebrow="Our Portfolio"
              title="The full ASD International catalogue."
              description={`Pharmaceutical-grade formulas across ${products.length} science-backed products — from comprehensive multi-nutrients to targeted iron and specialty supplements.`}
            />
          </div>
        </section>

        {/* Grid */}
        <section className="relative pb-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <ProductsGrid />
          </div>
        </section>

        {/* CTA */}
        <section className="relative pb-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-leaf-600 text-white p-10 md:p-14 shadow-glow-brand relative overflow-hidden">
              <div
                className="absolute inset-0 bg-grid-faint bg-grid-32 opacity-15"
                aria-hidden
              />
              <div className="relative grid gap-6 md:grid-cols-2 items-center">
                <div>
                  <h3 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
                    Looking to distribute or prescribe?
                  </h3>
                  <p className="mt-3 text-white/85 leading-relaxed max-w-lg">
                    Our team partners with healthcare professionals,
                    distributors, and pharmacies across the GCC and Middle
                    East. Reach out for clinical information or commercial
                    terms.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 md:justify-end">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium bg-white text-brand-700 hover:bg-brand-50 transition cursor-pointer"
                  >
                    Get in touch
                  </Link>
                  <a
                    href="mailto:info@asdinternational.co"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium border border-white/40 text-white hover:bg-white/10 transition cursor-pointer"
                  >
                    info@asdinternational.co
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
