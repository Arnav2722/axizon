// import { Reveal, SectionHeading } from '@/components/Reveal';
// import { IMAGES, MONO_FILTER } from '@/lib/images';

// export function About() {
//   return (
//     <section id="about" className="relative overflow-hidden bg-black py-28 lg:py-36">
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -right-40 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-white/[0.03] blur-[120px]"
//       />
//       <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
//         <SectionHeading
//           eyebrow="About Axizon"
//           title={
//             <>
//               Built in India.
//               <br />
//               <span className="sheen-text">Designed for the World.</span>
//             </>
//           }
//         />

//         <div className="mt-16 grid gap-14 lg:grid-cols-2">
//           <Reveal delay={0.1}>
//             <div className="relative overflow-hidden rounded-2xl border border-white/10">
//               <img
//                 src={IMAGES.archCircle}
//                 alt="Abstract monochrome architecture representing Axizon's design philosophy"
//                 loading="lazy"
//                 className="aspect-[4/3] w-full object-cover opacity-70 transition-transform duration-700 hover:scale-105"
//                 style={{ filter: MONO_FILTER }}
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
//               <p className="absolute bottom-6 left-6 max-w-[240px] font-display text-lg font-medium leading-snug text-white">
//                 Minimal by design. Maximal in impact.
//               </p>
//             </div>
//           </Reveal>

//           <div>
//             <Reveal delay={0.15}>
//               <p className="text-xl leading-relaxed text-white sm:text-2xl sm:leading-relaxed">
//                 Axizon is an independent digital solutions agency based in India, serving businesses globally. We
//                 bring together creative design, modern technology, and strategic thinking to build digital
//                 experiences that make a difference.
//               </p>
//             </Reveal>
//             <Reveal delay={0.22} className="mt-8 space-y-6 text-soft">
//               <p className="leading-relaxed">
//                 Our mission is to make premium digital solutions accessible to businesses of every size, without
//                 compromising on quality, functionality, or professionalism.
//               </p>
//               <p className="leading-relaxed">
//                 We believe in transparent communication, fair pricing, and long-term client relationships.
//               </p>
//             </Reveal>

//             <Reveal delay={0.3}>
//               <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
//                 {[
//                   { stat: '100%', label: 'Custom-built, never templated' },
//                   { stat: 'Global', label: 'Serving clients across time zones' },
//                   { stat: 'Direct', label: 'You talk to the people building it' },
//                 ].map((item) => (
//                   <div
//                     key={item.label}
//                     className="bg-black px-6 py-8 transition-colors duration-300 hover:bg-white/[0.04]"
//                   >
//                     <p className="font-display text-3xl font-semibold text-white">{item.stat}</p>
//                     <p className="mt-2 text-sm text-soft">{item.label}</p>
//                   </div>
//                 ))}
//               </div>
//             </Reveal>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


import { Sparkles, Layers } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.06] bg-obsidian"
    >
      <div className="site-frame mx-auto max-w-6xl px-6 py-28 text-center lg:py-36">
        <Reveal>
          <p className="font-script-eyebrow mb-4 text-3xl text-violetBright sm:text-4xl">
            About us
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="font-serif-display mx-auto max-w-4xl text-3xl font-normal leading-[1.28] tracking-tight text-white sm:text-5xl sm:leading-[1.24] lg:text-[3.5rem]">
            We design digital products that look stunning, feel effortless, and
            help{" "}
            <span className="mx-1 inline-flex h-10 w-10 -translate-y-1 items-center justify-center rounded-xl border border-white/15 bg-white text-obsidian shadow-lg sm:h-12 sm:w-12">
              <Layers className="h-5 w-5 text-violetGlow sm:h-6 sm:w-6" />
            </span>{" "}
            businesses{" "}
            <span className="text-white/40">
              reach their full potential one beautiful pixel{" "}
              <span className="mx-1 inline-flex h-10 w-10 -translate-y-1 items-center justify-center rounded-xl border border-violetBright/40 bg-gradient-to-br from-violetGlow to-purple-950 text-white shadow-[0_0_20px_rgba(168,85,247,0.5)] sm:h-12 sm:w-12">
                <Sparkles className="h-5 w-5 text-white sm:h-6 sm:w-6" />
              </span>{" "}
              at a time for real people who truly care about great design.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-12 flex justify-center">
            <Button href="#services" variant="secondary" icon="arrow">
              Learn More About Us
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
