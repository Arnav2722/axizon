import type { ReactNode } from 'react';

interface ButtonProps {
  href?: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
}

const base =
  'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-50';

export function Button({ href, children, variant = 'primary', className = '', type = 'button', onClick, disabled }: ButtonProps) {
  const classes =
    variant === 'primary'
      ? `${base} bg-white text-black hover:shadow-[0_0_50px_rgba(255,255,255,0.35)] hover:-translate-y-0.5 active:scale-[0.98] ${className}`
      : `${base} border border-white/25 bg-transparent text-white hover:border-white hover:bg-white/10 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:-translate-y-0.5 active:scale-[0.98] ${className}`;

  const sheen = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
    />
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {sheen}
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {sheen}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
