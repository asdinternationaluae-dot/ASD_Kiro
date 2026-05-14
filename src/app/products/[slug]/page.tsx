import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  ChevronLeft,
  Pill,
  Beaker,
  Sparkles,
  ClipboardList,
  Package,
  ArrowUpRight,
} from 'lucide-react';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import ProductCard from '@/components/products/ProductCard';
import {
  products,
  getProductBySlug,
  getRelatedProducts,
} from '@/lib/products';

type PageProps = { params: { slug: string } };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: 'Product not found' };
  return {
    title: `${product.name} — ${product.category}`,
    description: product.description,
    openGraph: {
      title: `${product.name} — ASD International`,
      description: product.description,
      images: [{ url: product.image }],
    },
  };
}

export default function ProductPage({ params }: PageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = getRelatedProducts(product.slug, 3);
  const isBrand = product.accent === 'brand';
  const accentText = isBrand ? 'text-brand-700' : 'text-leaf-700';
  const accentBg = isBrand ? 'bg-brand-50' : 'bg-leaf-50';
  const accentBorder = isBrand ? 'border-brand-200' : 'border-leaf-200';
  const accentDot = isBrand ? 'bg-brand-600' : 'bg-leaf-500';

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-24">
        {/* Breadcrumb */}
        <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm text-ink-700 hover:text-brand-700 transition-colors cursor-pointer"
          >
            <ChevronLeft size={16} />
            Back to all products
          </Link>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-aurora-light pointer-events-none" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-8 md:py-16">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              {/* Image */}
              <div className="lg:col-span-6">
                <div className="relative aspect-square rounded-3xl bg-white border border-brand-100 shadow-card overflow-hidden holo-border">
                  <div className="absolute inset-0 bg-aurora-light opacity-60" />
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 50vw"
                    className="object-contain p-10 drop-shadow-[0_30px_70px_rgba(11,55,104,0.18)]"
                    priority
                  />
                  <div
                    className={`absolute top-5 left-5 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-mono uppercase tracking-[0.18em] border ${accentBg} ${accentBorder} ${accentText}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${accentDot}`} />
                    {product.category}
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="lg:col-span-6">
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight text-ink-900">
                  {product.name}
                </h1>
                <p className={`mt-3 text-lg font-medium ${accentText}`}>
                  {product.tagline}
                </p>
                <p className="mt-6 text-ink-700 leading-relaxed text-base md:text-lg">
                  {product.description}
                </p>

                <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                  <MetaCard
                    icon={<Pill size={16} />}
                    label="Form"
                    value={product.form}
                  />
                  {product.packSize ? (
                    <MetaCard
                      icon={<Package size={16} />}
                      label="Pack size"
                      value={product.packSize}
                    />
                  ) : null}
                </dl>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium bg-brand-600 text-white hover:bg-brand-700 transition cursor-pointer shadow-glow-brand"
                  >
                    Inquire about this product
                    <ArrowUpRight size={14} />
                  </Link>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium bg-white text-brand-700 hover:bg-brand-50 transition cursor-pointer border border-brand-100"
                  >
                    Browse catalogue
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Body sections */}
        <section className="relative">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 mt-12 md:mt-16">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Active ingredients */}
              <article className="lg:col-span-7 rounded-3xl bg-white border border-brand-100 shadow-card p-7 md:p-9">
                <SectionTitle
                  icon={<Beaker size={16} />}
                  eyebrow="Composition"
                  title="Active ingredients"
                />
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {product.ingredients.map((ing) => (
                    <li
                      key={ing.name}
                      className="rounded-xl bg-ink-50 border border-brand-100 px-4 py-3 flex items-center justify-between gap-3"
                    >
                      <span className="text-sm font-medium text-ink-900">
                        {ing.name}
                      </span>
                      <span className="text-xs font-mono text-brand-700 bg-white border border-brand-100 rounded-full px-2.5 py-1 shrink-0">
                        {ing.amount}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* Dosage */}
              <article className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-brand-50 to-leaf-50 border border-brand-100 p-7 md:p-9 relative overflow-hidden">
                <div
                  className="absolute inset-0 bg-grid-faint bg-grid-32 opacity-30"
                  aria-hidden
                />
                <div className="relative">
                  <SectionTitle
                    icon={<ClipboardList size={16} />}
                    eyebrow="How to take it"
                    title="Recommended dosage"
                  />
                  <p className="mt-6 text-ink-800 text-base md:text-lg leading-relaxed">
                    {product.dosage}
                  </p>
                  <p className="mt-6 text-xs text-ink-500 leading-relaxed">
                    Always consult a qualified healthcare professional before
                    starting any nutritional supplement, especially during
                    pregnancy or if you are taking other medications.
                  </p>
                </div>
              </article>

              {/* Benefits */}
              <article className="lg:col-span-12 rounded-3xl bg-white border border-brand-100 shadow-card p-7 md:p-9">
                <SectionTitle
                  icon={<Sparkles size={16} />}
                  eyebrow="What it does"
                  title="Key benefits"
                />
                <ul className="mt-6 grid gap-3 md:grid-cols-2">
                  {product.benefits.map((b, i) => (
                    <li key={b} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 grid place-items-center h-6 w-6 rounded-full text-[11px] font-mono shrink-0 ${
                          isBrand
                            ? 'bg-brand-50 text-brand-700 border border-brand-200'
                            : 'bg-leaf-50 text-leaf-700 border border-leaf-200'
                        }`}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-ink-800 leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* Related */}
        {related.length > 0 ? (
          <section className="relative mt-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <div className="text-xs uppercase tracking-[0.22em] text-brand-600 font-mono mb-2">
                    Related products
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-ink-900">
                    You may also be interested in
                  </h2>
                </div>
                <Link
                  href="/products"
                  className="text-sm font-medium text-brand-700 hover:text-brand-800 cursor-pointer inline-flex items-center gap-1.5"
                >
                  View all <ArrowUpRight size={14} />
                </Link>
              </div>
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p, i) => (
                  <li key={p.slug}>
                    <ProductCard product={p} index={i} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </>
  );
}

function MetaCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-white border border-brand-100 p-4 shadow-card">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-brand-600 font-mono">
        <span className="text-brand-600">{icon}</span>
        {label}
      </div>
      <div className="mt-1.5 font-display text-base font-semibold text-ink-900">
        {value}
      </div>
    </div>
  );
}

function SectionTitle({
  icon,
  eyebrow,
  title,
}: {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
}) {
  return (
    <div>
      <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-brand-600 font-mono">
        <span className="grid place-items-center h-7 w-7 rounded-lg bg-brand-50 border border-brand-100 text-brand-600">
          {icon}
        </span>
        {eyebrow}
      </div>
      <h2 className="mt-3 font-display text-2xl md:text-3xl font-semibold tracking-tight text-ink-900">
        {title}
      </h2>
    </div>
  );
}
