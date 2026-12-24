import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { IMAGES, MONO_FILTER } from '@/lib/images';

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-black py-32 lg:py-44">
      {/* photographic backdrop with heavy vignette */}
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src={IMAGES.heroGlow}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-[0.15]"
          style={{ filter: MONO_FILTER }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
        <Reveal>
          <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-white">Let&apos;s Build Something</span>
            <br />
            <span className="shimmer-text">Exceptional.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-soft">
            Whether you need a new website, a complete redesign, or a custom digital solution, Axizon is ready to
            bring your vision to life.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="#contact">Start Your Project</Button>
            <Button href="#contact" variant="secondary">
              Get a Free Consultation
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
