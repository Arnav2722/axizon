// import { Check, Minus } from 'lucide-react';
// import { Reveal, SectionHeading } from '@/components/Reveal';

// const rows = [
//   { feature: 'Development Cost', traditional: 'Often Higher', axizon: 'Competitive' },
//   { feature: 'Communication', traditional: 'Multiple Layers', axizon: 'Direct' },
//   { feature: 'Customization', traditional: 'Varies', axizon: 'Tailored' },
//   { feature: 'Project Flexibility', traditional: 'Varies', axizon: 'Flexible' },
//   { feature: 'Design Quality', traditional: 'Varies', axizon: 'Premium-Focused' },
//   { feature: 'Support', traditional: 'Package Dependent', axizon: 'Flexible Options' },
// ];

// export function Pricing() {
//   return (
//     <section id="pricing" className="relative bg-black py-28 lg:py-36">
//       <div className="mx-auto max-w-7xl px-6 lg:px-10">
//         <SectionHeading
//           eyebrow="Why Our Pricing Makes Sense"
//           title={
//             <>
//               Premium Results.
//               <br />
//               <span className="sheen-text">Competitive Pricing.</span>
//             </>
//           }
//           description="We deliver high-quality digital solutions at competitive prices through efficient development, direct communication, and reduced operational overhead — genuine value, not just the lowest number."
//         />

//         <Reveal delay={0.15}>
//           <div className="mt-16 overflow-x-auto">
//             <table className="w-full min-w-[640px] border-collapse text-left">
//               <thead>
//                 <tr className="border-b border-white/20">
//                   <th scope="col" className="py-5 pr-6 text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
//                     Feature
//                   </th>
//                   <th scope="col" className="py-5 pr-6 text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
//                     Traditional Agencies
//                   </th>
//                   <th scope="col" className="py-5 text-xs font-semibold uppercase tracking-[0.25em]">
//                     <span className="shimmer-text">Axizon</span>
//                   </th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {rows.map((row) => (
//                   <tr key={row.feature} className="border-b border-white/10 transition-colors hover:bg-white/[0.03]">
//                     <th scope="row" className="py-5 pr-6 text-sm font-medium text-white">
//                       {row.feature}
//                     </th>
//                     <td className="py-5 pr-6 text-sm text-white/50">
//                       <span className="inline-flex items-center gap-2">
//                         <Minus className="h-3.5 w-3.5 text-white/30" />
//                         {row.traditional}
//                       </span>
//                     </td>
//                     <td className="py-5 text-sm font-medium text-white">
//                       <span className="inline-flex items-center gap-2 rounded-lg px-2 py-1 transition-all duration-300 hover:bg-white/5 hover:shadow-[0_0_20px_rgba(255,255,255,0.08)]">
//                         <Check className="h-4 w-4 text-white" />
//                         {row.axizon}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </Reveal>
//       </div>
//     </section>
//   );
// }


import { Check, Minus, Sparkles } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { IMAGES } from "@/lib/images";

const rows = [
  {
    feature: "Development Cost",
    traditional: "Often Higher",
    axizon: "Competitive",
  },
  {
    feature: "Communication",
    traditional: "Multiple Layers",
    axizon: "Direct",
  },
  { feature: "Customization", traditional: "Varies", axizon: "Tailored" },
  {
    feature: "Project Flexibility",
    traditional: "Varies",
    axizon: "Flexible",
  },
  {
    feature: "Design Quality",
    traditional: "Varies",
    axizon: "Premium-Focused",
  },
  {
    feature: "Support",
    traditional: "Package Dependent",
    axizon: "Flexible Options",
  },
];

const oneTimeFeatures = [
  "UI & UX Design",
  "Responsive Development",
  "SEO & Performance Setup",
  "2 Rounds of Revisions",
  "Final Code Handoff",
];

const retainerFeatures = [
  "Priority Design & Dev Requests",
  "Weekly Check-ins & Updates",
  "Priority Response Time",
  "Full-Stack & AI Integrations",
  "Ongoing Maintenance & Support",
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian"
    >
      <div className="site-frame mx-auto max-w-6xl px-6 py-28 lg:px-10 lg:py-36">
        <SectionHeading
          eyebrow="Simple pricing"
          title={
            <>
              Plans designed to fit your{" "}
              <span className="italic text-[#d8b4fe]">unique budget</span>
            </>
          }
          description="We deliver high-quality digital solutions at competitive prices through efficient development, direct communication, and reduced operational overhead."
          align="center"
        />

        {/* Dribbble 2-card pricing layout */}
        <div className="mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-2">
          {/* Card 1: Dark One-Time Project */}
          <Reveal delay={0.08}>
            <div className="card-dark flex h-full flex-col rounded-3xl p-8 sm:p-10">
              <span className="w-fit rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-soft">
                One Time Project
              </span>

              <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Starting From
              </p>
              <p className="font-serif-display mt-1 text-6xl text-white">
                $999
              </p>

              <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-relaxed text-muted">
                Ideal for businesses needing a custom website or digital
                solution built to deliver lasting results.
              </p>

              <div className="mt-7">
                <Button
                  href="#contact"
                  variant="secondary"
                  icon="arrow"
                  className="w-full justify-between"
                >
                  Get Started Now
                </Button>
              </div>

              <div className="mt-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  What&apos;s Included
                </p>
                <ul className="mt-4 space-y-3">
                  {oneTimeFeatures.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-soft"
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-white/80" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Featured Starry Purple Subscription */}
          <Reveal delay={0.16}>
            <div className="card-violet-featured relative flex h-full flex-col overflow-hidden rounded-3xl p-8 shadow-[0_0_60px_rgba(139,44,245,0.2)] sm:p-10">
              <img
                src={IMAGES.pricingSky}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="pointer-events-none absolute inset-x-0 top-0 h-56 w-full object-cover opacity-45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-60 bg-gradient-to-b from-violetGlow/20 via-[#1a0d2e]/70 to-[#0b0810]"
              />

              <div className="relative z-10 flex h-full flex-col">
                <span className="w-fit rounded-full border border-violetBright/40 bg-violetGlow/25 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                  Monthly Partner
                </span>

                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-white/75">
                  ★ Monthly Retainer
                </p>
                <p className="font-serif-display mt-1 text-6xl text-white">
                  $1,499
                </p>

                <p className="mt-5 border-t border-white/15 pt-5 text-sm leading-relaxed text-soft">
                  Built for growing brands that want continuous design,
                  development, and technical support every month.
                </p>

                <div className="mt-7">
                  <Button
                    href="#contact"
                    variant="primary"
                    icon="phone"
                    className="w-full justify-between"
                  >
                    Get Started Now
                  </Button>
                </div>

                <div className="mt-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    What&apos;s Included
                  </p>
                  <ul className="mt-4 space-y-3">
                    {retainerFeatures.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm text-white/90"
                      >
                        <Sparkles className="h-3.5 w-3.5 shrink-0 text-violetBright" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Original Axizon comparison table */}
        <Reveal delay={0.2}>
          <div className="mt-20 overflow-x-auto rounded-2xl border border-white/10 bg-surface p-6 sm:p-8">
            <p className="font-script-eyebrow mb-1 text-2xl text-violetBright">
              Why our pricing makes sense
            </p>
            <h3 className="font-serif-display mb-6 text-3xl text-white">
              Axizon vs. Traditional Agencies
            </h3>
            <table className="w-full min-w-[580px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/15">
                  <th
                    scope="col"
                    className="py-4 pr-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted"
                  >
                    Feature
                  </th>
                  <th
                    scope="col"
                    className="py-4 pr-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted"
                  >
                    Traditional Agencies
                  </th>
                  <th
                    scope="col"
                    className="py-4 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-violetBright"
                  >
                    Axizon
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.feature}
                    className="border-b border-white/[0.06] transition-colors last:border-0 hover:bg-white/[0.02]"
                  >
                    <th
                      scope="row"
                      className="py-4 pr-6 text-sm font-medium text-white"
                    >
                      {row.feature}
                    </th>
                    <td className="py-4 pr-6 text-sm text-muted">
                      <span className="inline-flex items-center gap-2">
                        <Minus className="h-3.5 w-3.5 text-white/25" />
                        {row.traditional}
                      </span>
                    </td>
                    <td className="py-4 text-sm font-medium text-white">
                      <span className="inline-flex items-center gap-2 rounded-full bg-violetGlow/15 px-3 py-1 text-xs text-[#e9d5ff]">
                        <Check className="h-3.5 w-3.5 text-violetBright" />
                        {row.axizon}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
