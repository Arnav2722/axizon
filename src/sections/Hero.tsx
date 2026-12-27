// import { useRef } from 'react';
// import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
// import { ArrowDown } from 'lucide-react';
// import { Button } from '@/components/Button';
// import { IMAGES, MONO_FILTER } from '@/lib/images';

// const ease = [0.21, 0.47, 0.32, 0.98] as const;

// function fadeUp(delay: number) {
//   return {
//     initial: { opacity: 0, y: 28 },
//     animate: { opacity: 1, y: 0 },
//     transition: { duration: 0.8, delay, ease },
//   };
// }

// export function Hero() {
//   const reduce = useReducedMotion();
//   const anim = (delay: number) => (reduce ? {} : fadeUp(delay));

//   const sectionRef = useRef<HTMLElement>(null);
//   const mx = useMotionValue(50);
//   const my = useMotionValue(40);
//   const sx = useSpring(mx, { stiffness: 50, damping: 20 });
//   const sy = useSpring(my, { stiffness: 50, damping: 20 });
//   const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgba(255,255,255,0.07), transparent 65%)`;

//   const onMouseMove = (e: React.MouseEvent) => {
//     if (reduce) return;
//     const rect = sectionRef.current?.getBoundingClientRect();
//     if (!rect) return;
//     mx.set(((e.clientX - rect.left) / rect.width) * 100);
//     my.set(((e.clientY - rect.top) / rect.height) * 100);
//   };

//   return (
//     <section
//       id="home"
//       ref={sectionRef}
//       onMouseMove={onMouseMove}
//       className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-black"
//     >
//       {/* Monochrome photographic backdrop */}
//       <div aria-hidden="true" className="absolute inset-0">
//         <img
//           src={IMAGES.heroStreaks}
//           alt=""
//           loading="eager"
//           className="h-full w-full object-cover opacity-[0.18]"
//           style={{ filter: MONO_FILTER }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black" />
//       </div>

//       {/* Mouse-tracking spotlight (desktop only) */}
//       {!reduce && (
//         <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block" style={{ background: spotlight }} />
//       )}

//       <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-40 lg:px-10">
//         <motion.p
//           {...anim(0.05)}
//           className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.35em] text-white/50"
//         >
//           <span className="inline-block h-1.5 w-1.5 animate-pulse-glow rounded-full bg-white" />
//           Independent Digital Agency · India
//         </motion.p>

//         <h1 className="mt-8 font-display text-[13vw] font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl xl:text-[6.5rem]">
//           <motion.span {...anim(0.15)} className="block text-white">
//             Premium Digital
//           </motion.span>
//           <motion.span {...anim(0.24)} className="block">
//             <span className="shimmer-text">Solutions.</span>
//           </motion.span>
//           <motion.span {...anim(0.34)} className="block text-white/40">
//             Without the Premium Price.
//           </motion.span>
//         </h1>

//         <motion.p {...anim(0.5)} className="mt-10 max-w-2xl text-lg leading-relaxed text-soft sm:text-xl">
//           Axizon builds powerful websites, digital products, and custom software that help businesses grow. We
//           combine international quality, innovative technology, and competitive pricing to deliver exceptional value.
//         </motion.p>

//         <motion.div {...anim(0.62)} className="mt-12 flex flex-col gap-4 sm:flex-row">
//           <Button href="#contact">Start Your Project</Button>
//           <Button href="#portfolio" variant="secondary">
//             Explore Our Work
//           </Button>
//         </motion.div>

//         <motion.p
//           {...anim(0.76)}
//           className="mt-16 font-mono text-xs font-medium uppercase tracking-[0.25em] text-white/40"
//         >
//           Global Reach · India-Based Expertise · Affordable Excellence
//         </motion.p>
//       </div>

//       <motion.a
//         href="#why-axizon"
//         aria-label="Scroll to next section"
//         className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-white/40 transition-colors hover:text-white sm:block"
//         animate={reduce ? undefined : { y: [0, 8, 0] }}
//         transition={reduce ? undefined : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
//       >
//         <ArrowDown className="h-5 w-5" />
//       </motion.a>
//     </section>
//   );
// }

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/Button";
import { IMAGES } from "@/lib/images";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  };
}

export function Hero() {
  const reduce = useReducedMotion();
  const anim = (delay: number) => (reduce ? {} : fadeUp(delay));

  const sectionRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(650px circle at ${sx}% ${sy}%, rgba(168,85,247,0.18), transparent 65%)`;

  const onMouseMove = (e: React.MouseEvent) => {
    if (reduce) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(((e.clientX - rect.left) / rect.width) * 100);
    my.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={onMouseMove}
      className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-obsidian pt-32"
    >
      {/* Starry purple twilight sky backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={IMAGES.heroSky}
          alt=""
          loading="eager"
          className="h-full w-full object-cover opacity-55"
        />
        <img
          src={IMAGES.heroTwilight}
          alt=""
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-screen"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 55% at 50% 35%, rgba(168,85,247,0.32) 0%, rgba(15,8,28,0.45) 55%, #050308 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent" />
      </div>

      {/* Mouse-tracking purple spotlight (desktop only) */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden md:block"
          style={{ background: spotlight }}
        />
      )}

      <div className="site-frame relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 pb-8 text-center lg:px-10">
        <motion.p
          {...anim(0.05)}
          className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.35em] text-white/60"
        >
          <span className="inline-block h-1.5 w-1.5 animate-pulse-glow rounded-full bg-violetBright shadow-[0_0_10px_rgba(168,85,247,0.9)]" />
          Independent Digital Agency · India
        </motion.p>

        <motion.h1
          {...anim(0.14)}
          className="font-serif-display mt-7 max-w-4xl text-5xl font-normal leading-[1.06] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]"
        >
          Premium Digital{" "}
          <span className="italic text-[#d8b4fe]">Solutions.</span>
          <br />
          Without the Premium Price.
        </motion.h1>

        <motion.p
          {...anim(0.28)}
          className="mt-7 max-w-2xl text-base leading-relaxed text-soft sm:text-lg"
        >
          Axizon builds powerful websites, digital products, and custom software
          that help businesses grow. We combine international quality,
          innovative technology, and competitive pricing to deliver exceptional
          value.
        </motion.p>

        <motion.div
          {...anim(0.4)}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button href="#contact" variant="primary" icon="phone">
            Start Your Project
          </Button>
          <Button href="#portfolio" variant="secondary" icon="arrow">
            Explore Our Work
          </Button>
        </motion.div>

        <motion.p
          {...anim(0.52)}
          className="mt-10 font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-white/45"
        >
          Global Reach · India-Based Expertise · Affordable Excellence
        </motion.p>

        {/* Bottom emerging visual */}
        <motion.div
          {...anim(0.6)}
          className="relative mt-10 w-full max-w-xs sm:max-w-sm"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full bg-violetGlow/25 blur-3xl"
          />
          <div className="relative overflow-hidden rounded-t-full border-x border-t border-white/10 bg-obsidian/40 shadow-[0_-20px_60px_rgba(139,44,245,0.2)]">
            <img
              src={IMAGES.avatarMain}
              alt="Axizon Creative Studio"
              className="aspect-[4/3.6] w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent" />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to next section"
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 text-white/50 transition-colors hover:text-violetBright sm:block"
        animate={reduce ? undefined : { y: [0, 8, 0] }}
        transition={
          reduce
            ? undefined
            : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
