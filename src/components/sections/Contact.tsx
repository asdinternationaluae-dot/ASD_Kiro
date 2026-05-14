'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Loader2,
  Check,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { site } from '@/lib/site';

type FormState = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  interest: string;
  message: string;
};

const initialState: FormState = {
  name: '',
  email: '',
  phone: '',
  organization: '',
  interest: 'Distribution & Partnership',
  message: '',
};

const interests = [
  'Product Inquiry',
  'Distribution & Partnership',
  'Medical / Clinical Information',
  'General Question',
  'Other',
];

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<
    | { kind: 'idle' }
    | { kind: 'loading' }
    | { kind: 'success'; ticketId: string; message: string }
    | { kind: 'error'; errors?: Record<string, string>; message?: string }
  >({ kind: 'idle' });

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus({ kind: 'loading' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({
          kind: 'error',
          errors: data.errors,
          message: data.error || 'Please correct the highlighted fields.',
        });
        return;
      }
      setStatus({
        kind: 'success',
        ticketId: data.ticketId,
        message: data.message,
      });
      setForm(initialState);
    } catch {
      setStatus({
        kind: 'error',
        message: 'Network error — please try again.',
      });
    }
  }

  function fieldError(key: keyof FormState): string | undefined {
    return status.kind === 'error' ? status.errors?.[key] : undefined;
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-aurora-light opacity-70 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Ready to partner with us?"
          title="Let's connect."
          description="Whether you're a healthcare professional, distributor, or looking for premium supplements, our team is ready to assist you."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Contact details + map */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href={`mailto:${site.contact.email}`}
              className="group block rounded-2xl bg-white border border-brand-100 p-6 hover:border-brand-200 hover:shadow-card transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <span className="grid place-items-center h-12 w-12 rounded-xl bg-brand-50 text-brand-600 border border-brand-100">
                  <Mail size={20} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-brand-600 font-mono">
                    Email
                  </div>
                  <div className="font-display text-lg font-medium text-ink-900">
                    {site.contact.email}
                  </div>
                </div>
              </div>
            </a>

            <a
              href={`tel:${site.contact.phone.replace(/\s/g, '')}`}
              className="group block rounded-2xl bg-white border border-brand-100 p-6 hover:border-brand-200 hover:shadow-card transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <span className="grid place-items-center h-12 w-12 rounded-xl bg-leaf-50 text-leaf-600 border border-leaf-100">
                  <Phone size={20} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-brand-600 font-mono">
                    Phone
                  </div>
                  <div className="font-display text-lg font-medium text-ink-900">
                    {site.contact.phone}
                  </div>
                </div>
              </div>
            </a>

            <div className="rounded-2xl bg-white border border-brand-100 p-6">
              <div className="flex items-center gap-4 mb-3">
                <span className="grid place-items-center h-12 w-12 rounded-xl bg-brand-50 text-brand-700 border border-brand-100">
                  <MapPin size={20} />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-brand-600 font-mono">
                    Headquarters
                  </div>
                  <div className="font-display text-lg font-medium leading-tight text-ink-900">
                    Abu Dhabi, UAE
                  </div>
                </div>
              </div>
              <ul className="text-sm text-ink-700 leading-relaxed pl-16 space-y-0.5">
                {site.contact.addressLines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>

            {/* Map embed */}
            <div className="rounded-2xl bg-white border border-brand-100 overflow-hidden shadow-card">
              <div className="relative aspect-[4/3] bg-ink-100">
                <iframe
                  src={site.contact.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="ASD International Medical Requisites LLC — location map"
                  className="absolute inset-0 w-full h-full border-0"
                />
              </div>
              <div className="p-4 flex items-center justify-between border-t border-brand-100">
                <div className="text-xs text-ink-500 font-mono">
                  ICAD III · Abu Dhabi
                </div>
                <a
                  href={site.contact.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:text-brand-800 cursor-pointer"
                >
                  Open in Google Maps
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-brand-100 p-6">
              <div className="text-xs uppercase tracking-[0.18em] text-brand-600 font-mono mb-3">
                Working hours
              </div>
              <ul className="text-sm text-ink-800 space-y-1">
                <li className="flex justify-between">
                  <span>Mon — Fri</span>
                  <span className="text-leaf-600 font-medium">09:00 — 17:00 GST</span>
                </li>
                <li className="flex justify-between">
                  <span>Sat — Sun</span>
                  <span className="text-ink-500">Closed</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-3xl bg-white border border-brand-100 shadow-card p-7 md:p-9 holo-border"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Full name"
                id="name"
                value={form.name}
                onChange={(v) => update('name', v)}
                error={fieldError('name')}
                required
              />
              <Field
                label="Email address"
                id="email"
                type="email"
                value={form.email}
                onChange={(v) => update('email', v)}
                error={fieldError('email')}
                required
              />
              <Field
                label="Phone (optional)"
                id="phone"
                type="tel"
                value={form.phone}
                onChange={(v) => update('phone', v)}
              />
              <Field
                label="Organization (optional)"
                id="organization"
                value={form.organization}
                onChange={(v) => update('organization', v)}
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="interest"
                className="text-xs uppercase tracking-[0.18em] text-brand-600 font-mono"
              >
                Subject
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {interests.map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => update('interest', opt)}
                    className={`rounded-full px-3.5 py-1.5 text-sm border transition-colors cursor-pointer ${
                      form.interest === opt
                        ? 'bg-brand-600 border-brand-600 text-white'
                        : 'bg-white border-brand-100 text-ink-700 hover:border-brand-300'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="message"
                className="text-xs uppercase tracking-[0.18em] text-brand-600 font-mono"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) => update('message', e.target.value)}
                aria-invalid={!!fieldError('message')}
                className="mt-2 w-full rounded-xl bg-white border border-brand-100 px-4 py-3 text-sm placeholder:text-ink-500 focus:border-brand-400 focus:bg-brand-50/40 transition-colors outline-none resize-none text-ink-900"
                placeholder="Tell us about your needs…"
              />
              {fieldError('message') ? (
                <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1.5">
                  <AlertCircle size={12} />
                  {fieldError('message')}
                </p>
              ) : null}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-ink-500 max-w-md">
                By submitting, you agree to our processing of the information
                you provide for the sole purpose of responding to your enquiry.
              </p>
              <Button type="submit" loading={status.kind === 'loading'}>
                {status.kind === 'loading' ? (
                  <>
                    <Loader2 size={14} className="animate-spin mr-1.5 inline" />
                    Sending…
                  </>
                ) : (
                  'Send message'
                )}
              </Button>
            </div>

            {status.kind === 'success' ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-xl border border-leaf-200 bg-leaf-50 p-4 flex items-start gap-3"
              >
                <Check size={18} className="text-leaf-600 mt-0.5 shrink-0" />
                <div className="text-sm">
                  <div className="text-leaf-700 font-medium">
                    {status.message}
                  </div>
                  <div className="text-leaf-600 text-xs font-mono mt-1">
                    Ticket: {status.ticketId}
                  </div>
                </div>
              </motion.div>
            ) : null}

            {status.kind === 'error' && status.message && !status.errors ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 flex items-start gap-3"
              >
                <AlertCircle size={18} className="text-rose-600 mt-0.5 shrink-0" />
                <div className="text-sm text-rose-700">{status.message}</div>
              </motion.div>
            ) : null}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  required,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-xs uppercase tracking-[0.18em] text-brand-600 font-mono"
      >
        {label}
        {required ? <span className="text-leaf-600"> *</span> : null}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        className="mt-2 w-full rounded-xl bg-white border border-brand-100 px-4 py-3 text-sm placeholder:text-ink-500 focus:border-brand-400 focus:bg-brand-50/40 transition-colors outline-none text-ink-900"
      />
      {error ? (
        <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1.5">
          <AlertCircle size={12} />
          {error}
        </p>
      ) : null}
    </div>
  );
}
