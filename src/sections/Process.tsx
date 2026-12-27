// import { Reveal, SectionHeading } from '@/components/Reveal';

// const steps = [
//   { number: '01', title: 'Discovery', description: 'Understanding your business, requirements, and objectives.' },
//   { number: '02', title: 'Strategy', description: 'Planning the website structure, functionality, and user experience.' },
//   { number: '03', title: 'Design', description: 'Creating a premium visual identity and intuitive interface.' },
//   { number: '04', title: 'Development', description: 'Building, testing, and optimizing the complete solution.' },
//   { number: '05', title: 'Launch & Support', description: 'Deploying the project and providing ongoing assistance.' },
// ];

// export function Process() {
//   return (
//     <section id="process" className="relative bg-black py-28 lg:py-36">
//       <div className="mx-auto max-w-7xl px-6 lg:px-10">
//         <SectionHeading
//           eyebrow="Our Process"
//           title={
//             <>
//               From Idea <span className="sheen-text">to Launch</span>
//             </>
//           }
//         />

//         <div className="relative mt-20">
//           {/* thin connecting line */}
//           <div aria-hidden="true" className="absolute left-[27px] top-0 h-full w-px bg-white/10 sm:left-1/2" />

//           <div className="space-y-16">
//             {steps.map((step, i) => {
//               const alignLeft = i % 2 === 0;
//               return (
//                 <Reveal key={step.number} delay={0.05}>
//                   <div className={`relative flex gap-8 sm:w-1/2 ${alignLeft ? 'sm:pr-14' : 'sm:ml-auto sm:pl-14'}`}>
//                     {/* node on the line */}
//                     <div
//                       aria-hidden="true"
//                       className={`absolute top-3 h-3.5 w-3.5 rounded-full border border-white/40 bg-black left-5 sm:top-6 ${
//                         alignLeft ? 'sm:-right-[7px]' : 'sm:-left-[7px]'
//                       }`}
//                     />
//                     <div className="pl-14 sm:pl-0">
//                       <span className="outline-text font-display text-6xl font-bold leading-none transition-all duration-500 hover:text-white sm:text-7xl">
//                         {step.number}
//                       </span>
//                       <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white">
//                         {step.title}
//                       </h3>
//                       <p className="mt-2 max-w-sm leading-relaxed text-soft">{step.description}</p>
//                     </div>
//                   </div>
//                 </Reveal>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


import { Compass, FolderSearch, Layers, Code2, Rocket } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { IMAGES } from "@/lib/images";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "Understanding your business, requirements, and objectives.",
    icon: FolderSearch,
    featured: true,
  },
  {
    number: "02",
    title: "Strategy",
    description:
      "Planning the website structure, functionality, and user experience.",
    icon: Compass,
    featured: false,
  },
  {
    number: "03",
    title: "Design",
    description: "Creating a premium visual identity and intuitive interface.",
    icon: Layers,
    featured: false,
  },
  {
    number: "04",
    title: "Development",
    description: "Building, testing, and optimizing the complete solution.",
    icon: Code2,
    featured: false,
  },
  {
    number: "05",
    title: "Launch & Support",
    description: "Deploying the project and providing ongoing assistance.",
    icon: Rocket,
    featured: false,
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian"
    >
      <div className="site-frame mx-auto max-w-6xl px-6 py-28 lg:px-10 lg:py-36">
        <SectionHeading
          eyebrow="Working process"
          title={
            <>
              From Idea <span className="italic text-[#d8b4fe]">to Launch</span>
            </>
          }
          align="center"
        />

        <div className="relative mx-auto mt-20 max-w-4xl">
          {/* Thin vertical center connecting line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-6 top-4 w-px bg-gradient-to-b from-violetBright/70 via-white/15 to-white/5 md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-12">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const alignLeft = i % 2 === 1;

              return (
                <Reveal key={step.number} delay={i * 0.06}>
                  <div
                    className={`relative rounded-2xl transition-all duration-500 ${
                      step.featured
                        ? "overflow-hidden border border-violetBright/35 p-6 shadow-[0_0_50px_rgba(139,44,245,0.22)] md:p-8"
                        : "py-3 md:py-4"
                    }`}
                  >
                    {/* Starry twilight banner behind the featured step */}
                    {step.featured && (
                      <>
                        <img
                          src={IMAGES.processBanner}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover opacity-55"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-r from-[#2e1065]/75 via-[#4c1d95]/55 to-[#1e1b4b]/80"
                        />
                      </>
                    )}

                    <div className="relative grid grid-cols-[48px_1fr] items-center gap-4 md:grid-cols-[1fr_48px_1fr] md:gap-8">
                      {/* Left column (desktop) */}
                      <div
                        className={`hidden md:flex ${
                          alignLeft
                            ? "flex-col items-end text-right"
                            : "justify-end"
                        }`}
                      >
                        {alignLeft ? (
                          <div>
                            <h3 className="font-serif-display text-2xl text-white sm:text-3xl">
                              {step.title}
                            </h3>
                            <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-soft sm:text-sm">
                              {step.description}
                            </p>
                          </div>
                        ) : (
                          <div
                            className={`flex h-16 w-16 items-center justify-center rounded-full border ${
                              step.featured
                                ? "border-violetBright bg-violetGlow/40 text-white shadow-[0_0_28px_rgba(168,85,247,0.75)]"
                                : "border-white/15 bg-surface text-white/80"
                            }`}
                          >
                            <Icon className="h-6 w-6" />
                          </div>
                        )}
                      </div>

                      {/* Center glowing dot */}
                      <div className="relative z-10 flex items-center justify-center">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            step.featured
                              ? "border-violetBright bg-violetBright/30 shadow-[0_0_18px_rgba(168,85,247,0.9)]"
                              : "border-white/25 bg-obsidian"
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              step.featured ? "bg-white" : "bg-white/80"
                            }`}
                          />
                        </span>
                      </div>

                      {/* Right column (desktop) / single content column (mobile) */}
                      <div
                        className={`flex flex-col ${
                          alignLeft ? "md:items-start" : ""
                        }`}
                      >
                        {/* Mobile icon + text */}
                        <div className="flex items-start gap-4 md:hidden">
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${
                              step.featured
                                ? "border-violetBright bg-violetGlow/40 text-white shadow-[0_0_20px_rgba(168,85,247,0.65)]"
                                : "border-white/15 bg-surface text-white/80"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="font-mono text-[10px] tracking-[0.2em] text-violetBright">
                              {step.number}
                            </span>
                            <h3 className="font-serif-display text-2xl text-white">
                              {step.title}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-soft">
                              {step.description}
                            </p>
                          </div>
                        </div>

                        {/* Desktop right slot */}
                        <div className="hidden md:block">
                          {alignLeft ? (
                            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-surface text-white/80">
                              <Icon className="h-6 w-6" />
                            </div>
                          ) : (
                            <div>
                              <h3 className="font-serif-display text-2xl text-white sm:text-3xl">
                                {step.title}
                              </h3>
                              <p
                                className={`mt-1.5 max-w-xs text-xs leading-relaxed sm:text-sm ${
                                  step.featured ? "text-white/85" : "text-soft"
                                }`}
                              >
                                {step.description}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
