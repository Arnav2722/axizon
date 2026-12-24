import { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Button } from '@/components/Button';
import { IMAGES, MONO_FILTER } from '@/lib/images';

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
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgba(255,255,255,0.07), transparent 65%)`;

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
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-black"
    >
      {/* Monochrome photographic backdrop */}
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src={IMAGES.heroStreaks}
          alt=""
          loading="eager"
          className="h-full w-full object-cover opacity-[0.18]"
          style={{ filter: MONO_FILTER }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black" />
      </div>

      {/* Mouse-tracking spotlight (desktop only) */}
      {!reduce && (
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block" style={{ background: spotlight }} />
      )}

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 pt-40 lg:px-10">
        <motion.p
          {...anim(0.05)}
          className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.35em] text-white/50"
        >
          <span className="inline-block h-1.5 w-1.5 animate-pulse-glow rounded-full bg-white" />
          Independent Digital Agency · India
        </motion.p>

        <h1 className="mt-8 font-display text-[13vw] font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl xl:text-[6.5rem]">
          <motion.span {...anim(0.15)} className="block text-white">
            Premium Digital
          </motion.span>
          <motion.span {...anim(0.24)} className="block">
            <span className="shimmer-text">Solutions.</span>
          </motion.span>
          <motion.span {...anim(0.34)} className="block text-white/40">
            Without the Premium Price.
          </motion.span>
        </h1>

        <motion.p {...anim(0.5)} className="mt-10 max-w-2xl text-lg leading-relaxed text-soft sm:text-xl">
          Axizon builds powerful websites, digital products, and custom software that help businesses grow. We
          combine international quality, innovative technology, and competitive pricing to deliver exceptional value.
        </motion.p>

        <motion.div {...anim(0.62)} className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Button href="#contact">Start Your Project</Button>
          <Button href="#portfolio" variant="secondary">
            Explore Our Work
          </Button>
        </motion.div>

        <motion.p
          {...anim(0.76)}
          className="mt-16 font-mono text-xs font-medium uppercase tracking-[0.25em] text-white/40"
        >
          Global Reach · India-Based Expertise · Affordable Excellence
        </motion.p>
      </div>

      <motion.a
        href="#why-axizon"
        aria-label="Scroll to next section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-white/40 transition-colors hover:text-white sm:block"
        animate={reduce ? undefined : { y: [0, 8, 0] }}
        transition={reduce ? undefined : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
