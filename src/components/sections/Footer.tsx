'use client';

import { useState, type FormEvent } from 'react';
import { Pill, Linkedin, Mail, Phone } from 'lucide-react';
import { site } from '@/lib/site';
import { products } from '@/lib/products';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');
  const [msg, setMsg] = useState('');

  async function subscribe(e: FormEvent) {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus('error');
        setMsg(data.error || 'Could not subscribe.');
        return;
      }
      setStatus('success');
      setMsg(data.message);
      setEmail('');
    } catch {
      setStatus('error');
      setMsg('Network error.');
    }
  }

  return (
    <footer className="relative pt-20 pb-10 border-t border-white/5">
      <div className="absolute inset-x-0 top-0 hairline" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#home" className="flex items-center gap-2.5 cursor-pointer">
              <span className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-cyan-300 to-mint-300 text-ink-900 shadow-glow">
                <Pill size={18} strokeWidth={2.4} />
              </span>
              <span className="font-display text-base font-semibold tracking-tight">
                ASD <span className="text-cyan-300">International</span>
              </span>
            </a>
            <p className="mt-4 text-sm text-slate-300/80 leading-relaxed max-w-md">
              ASD International is committed to advancing human health through
              science-backed pharmaceutical-grade nutritional supplements.
            </p>

            <form onSubmit={subscribe} className="mt-6 max-w-md">
              <label
                htmlFor="newsletter-email"
                className="text-xs uppercase tracking-[0.18em] text-cyan-300/70 font-mono"
              >
                Quarterly research digest
              </label>
              <div className="mt-2 flex gap-2 rounded-full glass p-1.5">
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@clinic.com"
                  className="flex-1 bg-transparent px-3 text-sm placeholder:text-slate-500 outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="rounded-full px-4 py-2 text-sm font-medium bg-gradient-to-r from-cyan-300 to-mint-300 text-ink-900 hover:brightness-110 transition-all cursor-pointer disabled:opacity-60"
                >
                  {status === 'loading' ? 'Sending' : 'Subscribe'}
                </button>
              </div>
              {msg ? (
                <p
                  className={`mt-2 text-xs ${
                    status === 'success' ? 'text-mint-300' : 'text-rose-300'
                  }`}
                >
                  {msg}
                </p>
              ) : null}
            </form>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.18em] text-cyan-300/70 font-mono mb-4">
              Company
            </h4>
            <ul className="space-y-2 text-sm">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.18em] text-cyan-300/70 font-mono mb-4">
              Products
            </h4>
            <ul className="space-y-2 text-sm">
              {products.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <a
                    href="#products"
                    className="text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.18em] text-cyan-300/70 font-mono mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-cyan-300" />
                <a
                  href={`tel:${site.contact.phone.replace(/\s/g, '')}`}
                  className="text-slate-300 hover:text-white cursor-pointer"
                >
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-cyan-300" />
                <a
                  href={`mailto:${site.contact.email}`}
                  className="text-slate-300 hover:text-white cursor-pointer break-all"
                >
                  {site.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Linkedin size={14} className="text-cyan-300" />
                <a
                  href="#"
                  className="text-slate-300 hover:text-white cursor-pointer"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/5">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p className="text-xs text-slate-500 font-mono">
            Built with care · Innovation for your health
          </p>
        </div>
      </div>
    </footer>
  );
}
