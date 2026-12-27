// import { motion, useReducedMotion } from 'framer-motion';
// import type { ReactNode } from 'react';

// interface RevealProps {
//   children: ReactNode;
//   delay?: number;
//   className?: string;
//   y?: number;
// }

// export function Reveal({ children, delay = 0, className, y = 32 }: RevealProps) {
//   const reduce = useReducedMotion();
//   return (
//     <motion.div
//       className={className}
//       initial={reduce ? undefined : { opacity: 0, y }}
//       whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: '-80px' }}
//       transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
//     >
//       {children}
//     </motion.div>
//   );
// }

// interface SectionHeadingProps {
//   eyebrow?: string;
//   title: ReactNode;
//   description?: string;
//   align?: 'left' | 'center';
// }

// export function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
//   const centered = align === 'center';
//   return (
//     <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
//       {eyebrow && (
//         <Reveal>
//           <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/50">
//             {eyebrow}
//           </p>
//         </Reveal>
//       )}
//       <Reveal delay={0.08}>
//         <h2 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
//           {title}
//         </h2>
//       </Reveal>
//       {description && (
//         <Reveal delay={0.16}>
//           <p className="mt-6 text-lg leading-relaxed text-soft">{description}</p>
//         </Reveal>
//       )}
//     </div>
//   );
// }


import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function Reveal({
  children,
  delay = 0,
  className,
  y = 28,
}: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? undefined : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <Reveal>
          <p className="font-script-eyebrow mb-2 text-2xl tracking-wide text-violetBright sm:text-3xl">
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2 className="font-serif-display text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
