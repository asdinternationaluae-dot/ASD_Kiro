'use client';

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  icon?: ReactNode;
  loading?: boolean;
};

const styles: Record<Variant, string> = {
  primary:
    'bg-brand-600 text-white hover:bg-brand-700 shadow-glow-brand',
  secondary:
    'bg-leaf-500 text-white hover:bg-leaf-600 shadow-glow-leaf',
  ghost:
    'bg-white text-brand-700 hover:bg-brand-50 border border-brand-100',
  outline:
    'bg-transparent text-brand-700 border border-brand-200 hover:bg-brand-50 hover:border-brand-400',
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
