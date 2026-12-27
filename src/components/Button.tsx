// import type { ReactNode } from 'react';

// interface ButtonProps {
//   href?: string;
//   children: ReactNode;
//   variant?: 'primary' | 'secondary';
//   className?: string;
//   type?: 'button' | 'submit';
//   onClick?: () => void;
//   disabled?: boolean;
// }

// const base =
//   'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-8 py-4 text-sm font-semibold tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-50';

// export function Button({ href, children, variant = 'primary', className = '', type = 'button', onClick, disabled }: ButtonProps) {
//   const classes =
//     variant === 'primary'
//       ? `${base} bg-white text-black hover:shadow-[0_0_50px_rgba(255,255,255,0.35)] hover:-translate-y-0.5 active:scale-[0.98] ${className}`
//       : `${base} border border-white/25 bg-transparent text-white hover:border-white hover:bg-white/10 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:-translate-y-0.5 active:scale-[0.98] ${className}`;

//   const sheen = (
//     <span
//       aria-hidden="true"
//       className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
//     />
//   );

//   if (href) {
//     return (
//       <a href={href} className={classes}>
//         {sheen}
//         <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
//       </a>
//     );
//   }
//   return (
//     <button type={type} onClick={onClick} disabled={disabled} className={classes}>
//       {sheen}
//       <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
//     </button>
//   );
// }


import type { ReactNode } from "react";
import { ArrowRightToLine, PhoneCall } from "lucide-react";

interface ButtonProps {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  icon?: "phone" | "arrow" | "none";
}

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  type = "button",
  onClick,
  disabled,
  icon,
}: ButtonProps) {
  const isPrimary = variant === "primary";
  const resolvedIcon = icon ?? (isPrimary ? "phone" : "arrow");

  const pillClasses = isPrimary
    ? "btn-violet-glow text-white"
    : "btn-dark-pill text-white/95 hover:text-white";

  const circleClasses = isPrimary
    ? "btn-violet-glow text-white"
    : "btn-dark-pill text-white/90 group-hover:text-white";

  const content = (
    <>
      <span
        className={`relative inline-flex items-center justify-center rounded-full px-6 py-3 text-[11px] font-medium uppercase tracking-[0.14em] transition-all duration-300 ${pillClasses}`}
      >
        {children}
      </span>
      {resolvedIcon !== "none" && (
        <span
          aria-hidden="true"
          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 ${circleClasses}`}
        >
          {resolvedIcon === "phone" ? (
            <PhoneCall className="h-4 w-4" />
          ) : (
            <ArrowRightToLine className="h-4 w-4" />
          )}
        </span>
      )}
    </>
  );

  const wrapperClasses = `group inline-flex items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-violetBright focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian disabled:cursor-not-allowed disabled:opacity-50 ${className}`;

  if (href) {
    return (
      <a href={href} className={wrapperClasses}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={wrapperClasses}
    >
      {content}
    </button>
  );
}
