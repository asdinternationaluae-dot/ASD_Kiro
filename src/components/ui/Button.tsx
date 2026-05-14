'use client';

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

type Variant = 'primary' | 'ghost' | 'outline';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  icon?: ReactNode;
  loading?: boolean;
};

const styles: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-cyan-300 to-mint-300 text-ink-900 hover:shadow-glow hover:brightness-110',
  ghost:
    'bg-white/5 text-white hover:bg-white/10 border border-white/10',
  outline:
    'bg-transparent text-white border border-cyan-300/40 hover:bg-cyan-300/10 hover:border-cyan-300',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    children,
    className = '',
    icon,
    loading = false,
    disabled,
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={`group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${styles[variant]} ${className}`}
      {...rest}
    >
      <span>{children}</span>
      <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        {icon ?? <ArrowUpRight size={16} strokeWidth={2.4} />}
      </span>
    </button>
  );
});

export default Button;
