'use client';

import Image from 'next/image';
import Link from 'next/link';

type Props = {
  /** Visual variant. `light` works on near-white surfaces; `glass` adds a soft tile underneath. */
  variant?: 'light' | 'glass';
  /** Render as a Link to "/" (default) or just the mark with no anchor. */
  asLink?: boolean;
  /** Show "ASD International" wordmark next to the official mark. */
  withWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

const SIZE = {
  sm: { box: 'h-8 w-8', img: 32 },
  md: { box: 'h-10 w-10', img: 40 },
  lg: { box: 'h-12 w-12', img: 48 },
} as const;

export default function Logo({
  variant = 'light',
  asLink = true,
  withWordmark = true,
  size = 'md',
  className = '',
}: Props) {
  const s = SIZE[size];

  const mark = (
    <span
      className={`relative grid place-items-center ${s.box} rounded-xl shrink-0 ${
        variant === 'glass'
          ? 'bg-white shadow-card'
          : 'bg-white border border-brand-100'
      }`}
      aria-hidden
    >
      <Image
        src="/ASD-LOGO.png"
        alt=""
        width={s.img}
        height={s.img}
        priority
        className="object-contain p-1"
      />
    </span>
  );

  const wordmark = withWordmark ? (
    <span className="font-display text-base font-semibold tracking-tight leading-tight">
      <span className="text-brand-700">ASD</span>{' '}
      <span className="text-leaf-600">International</span>
    </span>
  ) : null;

  const inner = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {mark}
      {wordmark}
    </span>
  );

  if (!asLink) {
    return (
      <span aria-label="ASD International" role="img">
        {inner}
      </span>
    );
  }

  return (
    <Link href="/" aria-label="ASD International — home" className="cursor-pointer">
      {inner}
    </Link>
  );
}
