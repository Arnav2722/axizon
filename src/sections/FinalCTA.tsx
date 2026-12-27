// import { Reveal } from '@/components/Reveal';
// import { Button } from '@/components/Button';
// import { IMAGES, MONO_FILTER } from '@/lib/images';

// export function FinalCTA() {
//   return (
//     <section className="relative overflow-hidden bg-black py-32 lg:py-44">
//       {/* photographic backdrop with heavy vignette */}
//       <div aria-hidden="true" className="absolute inset-0">
//         <img
//           src={IMAGES.heroGlow}
//           alt=""
//           loading="lazy"
//           className="h-full w-full object-cover opacity-[0.15]"
//           style={{ filter: MONO_FILTER }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black" />
//       </div>

//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-x-0 top-0 h-px"
//         style={{
//           background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
//         }}
//       />

//       <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
//         <Reveal>
//           <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
//             <span className="text-white">Let&apos;s Build Something</span>
//             <br />
//             <span className="shimmer-text">Exceptional.</span>
//           </h2>
//         </Reveal>
//         <Reveal delay={0.12}>
//           <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-soft">
//             Whether you need a new website, a complete redesign, or a custom digital solution, Axizon is ready to
//             bring your vision to life.
//           </p>
//         </Reveal>
//         <Reveal delay={0.24}>
//           <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
//             <Button href="#contact">Start Your Project</Button>
//             <Button href="#contact" variant="secondary">
//               Get a Free Consultation
//             </Button>
//           </div>
//         </Reveal>
//       </div>
//     </section>
//   );
// }


import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { IMAGES } from "@/lib/images";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian py-32 lg:py-44">
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src={IMAGES.heroSky}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 60% at 50% 50%, rgba(139,44,245,0.28) 0%, rgba(5,3,8,0.88) 70%, #050308 100%)",
          }}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(168,85,247,0.65), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
        <Reveal>
          <p className="font-script-eyebrow mb-3 text-3xl text-violetBright sm:text-4xl">
            Ready when you are
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-serif-display text-5xl font-normal leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Let&apos;s Build Something{" "}
            <span className="italic text-[#d8b4fe]">Exceptional.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-soft sm:text-lg">
            Whether you need a new website, a complete redesign, or a custom
            digital solution, Axizon is ready to bring your vision to life.
          </p>
        </Reveal>
        <Reveal delay={0.22}>
          <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="#contact" variant="primary" icon="phone">
              Start Your Project
            </Button>
            <Button href="#contact" variant="secondary" icon="arrow">
              Get a Free Consultation
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
