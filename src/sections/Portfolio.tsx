// import { useState } from 'react';
// import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
// import { ArrowUpRight } from 'lucide-react';
// import { Reveal, SectionHeading } from '@/components/Reveal';
// import { IMAGES, MONO_FILTER } from '@/lib/images';

// const categories = ['All Projects', 'Websites', 'E-commerce', 'Web Applications', 'AI Solutions'] as const;

// interface Project {
//   name: string;
//   category: Exclude<(typeof categories)[number], 'All Projects'>;
//   description: string;
//   technologies: string[];
//   concept: string;
//   image: string;
// }

// const projects: Project[] = [
//   {
//     name: 'Meridian Studio',
//     category: 'Websites',
//     description: 'A minimal marketing site for a design consultancy, built around bold typography and fast, fluid navigation.',
//     technologies: ['React', 'TypeScript', 'Tailwind CSS'],
//     concept: 'Concept Project',
//     image: IMAGES.archFacade,
//   },
//   {
//     name: 'Northline Store',
//     category: 'E-commerce',
//     description: 'A conversion-focused online store with streamlined product discovery and a friction-free checkout.',
//     technologies: ['Next.js', 'Stripe', 'PostgreSQL'],
//     concept: 'Concept Project',
//     image: IMAGES.ecommerce,
//   },
//   {
//     name: 'Atlas Dashboard',
//     category: 'Web Applications',
//     description: 'An operations dashboard that turns scattered business data into clear, actionable views.',
//     technologies: ['React', 'Node.js', 'Supabase'],
//     concept: 'Concept Project',
//     image: IMAGES.codeDark,
//   },
//   {
//     name: 'Veridian Assist',
//     category: 'AI Solutions',
//     description: 'An AI-powered support assistant that answers customer questions and routes complex cases to teams.',
//     technologies: ['OpenAI', 'Python', 'React'],
//     concept: 'Concept Project',
//     image: IMAGES.lightFlow,
//   },
//   {
//     name: 'Harbor & Co.',
//     category: 'Websites',
//     description: 'An editorial-style brand site with immersive scrolling and a strong visual hierarchy.',
//     technologies: ['Astro', 'Tailwind CSS'],
//     concept: 'Concept Project',
//     image: IMAGES.archDome,
//   },
//   {
//     name: 'Cartel Market',
//     category: 'E-commerce',
//     description: 'A multi-vendor marketplace with seller portals, unified inventory, and split payments.',
//     technologies: ['Next.js', 'PostgreSQL', 'Redis'],
//     concept: 'Concept Project',
//     image: IMAGES.archGeometric,
//   },
// ];

// /** Abstract monochrome site preview rendered in CSS — a browser-chrome mockup. */
// function BrowserMockup({ seed }: { seed: number }) {
//   const layouts = [
//     // Hero-style layout
//     (
//       <div className="flex h-full flex-col gap-[6%] p-[8%]">
//         <div className="flex items-center justify-between">
//           <div className="h-[7%] min-h-[6px] w-1/4 rounded bg-white/70" />
//           <div className="flex gap-[4%]">
//             <div className="h-[5px] w-6 rounded bg-white/25" />
//             <div className="h-[5px] w-6 rounded bg-white/25" />
//             <div className="h-[5px] w-6 rounded bg-white/25" />
//           </div>
//         </div>
//         <div className="flex flex-1 flex-col justify-center gap-[8%]">
//           <div className="h-[14%] min-h-[10px] w-3/4 rounded bg-white/80" />
//           <div className="h-[14%] min-h-[10px] w-1/2 rounded bg-white/30" />
//           <div className="h-[9%] min-h-[8px] w-1/4 rounded-full bg-white/85" />
//         </div>
//         <div className="flex gap-[3%]">
//           <div className="h-8 flex-1 rounded bg-white/10" />
//           <div className="h-8 flex-1 rounded bg-white/10" />
//           <div className="h-8 flex-1 rounded bg-white/10" />
//         </div>
//       </div>
//     ),
//     // Grid / commerce layout
//     (
//       <div className="flex h-full flex-col gap-[6%] p-[8%]">
//         <div className="flex items-center justify-between">
//           <div className="h-[7%] min-h-[6px] w-1/5 rounded bg-white/70" />
//           <div className="h-[9%] min-h-[8px] w-1/6 rounded-full bg-white/85" />
//         </div>
//         <div className="grid flex-1 grid-cols-3 gap-[4%]">
//           {[0, 1, 2, 3, 4, 5].map((n) => (
//             <div key={n} className={`rounded ${n === seed % 6 ? 'bg-white/30' : 'bg-white/10'}`} />
//           ))}
//         </div>
//       </div>
//     ),
//     // Dashboard layout
//     (
//       <div className="flex h-full gap-[5%] p-[6%]">
//         <div className="flex w-1/5 flex-col gap-[10%] rounded bg-white/10 p-[6%]">
//           {[0, 1, 2, 3].map((n) => (
//             <div key={n} className="h-[5px] rounded bg-white/30" />
//           ))}
//         </div>
//         <div className="flex flex-1 flex-col gap-[6%]">
//           <div className="h-[12%] min-h-[8px] w-1/2 rounded bg-white/60" />
//           <div className="flex flex-1 gap-[5%]">
//             <div className={`flex-1 rounded ${seed % 2 ? 'bg-white/25' : 'bg-white/12'}`} />
//             <div className="flex-1 rounded bg-white/12" />
//           </div>
//           <div className="h-1/3 rounded bg-white/12" />
//         </div>
//       </div>
//     ),
//   ];
//   return layouts[seed % layouts.length];
// }

// export function Portfolio() {
//   const [active, setActive] = useState<(typeof categories)[number]>('All Projects');
//   const reduce = useReducedMotion();

//   const filtered = projects.filter((p) => active === 'All Projects' || p.category === active);

//   return (
//     <section id="portfolio" className="relative bg-black py-28 lg:py-36">
//       <div className="mx-auto max-w-7xl px-6 lg:px-10">
//         <SectionHeading
//           eyebrow="Portfolio"
//           title={
//             <>
//               Selected <span className="text-white/50">Work</span>
//             </>
//           }
//           description="A showcase of our approach to design, development, and digital innovation."
//         />

//         <Reveal delay={0.2}>
//           <div className="mt-12 flex flex-wrap gap-3" role="tablist" aria-label="Project categories">
//             {categories.map((cat) => (
//               <button
//                 key={cat}
//                 type="button"
//                 role="tab"
//                 aria-selected={active === cat}
//                 onClick={() => setActive(cat)}
//                 className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
//                   active === cat
//                     ? 'border-white bg-white text-black'
//                     : 'border-white/20 text-white/60 hover:border-white/50 hover:text-white'
//                 }`}
//               >
//                 {cat}
//               </button>
//             ))}
//           </div>
//         </Reveal>

//         <motion.div layout className="mt-14 grid gap-10 md:grid-cols-2">
//           <AnimatePresence mode="popLayout">
//             {filtered.map((project, i) => (
//               <motion.article
//                 key={project.name}
//                 layout
//                 initial={reduce ? undefined : { opacity: 0, y: 24 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
//                 transition={{ duration: 0.4, delay: i * 0.05 }}
//                 className="group"
//               >
//                 {/* Browser mockup preview with photographic backdrop */}
//                 <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] transition-all duration-500 group-hover:border-white/30 group-hover:shadow-[0_0_60px_rgba(255,255,255,0.08)]">
//                   <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
//                     <span className="h-2.5 w-2.5 rounded-full border border-white/30" />
//                     <span className="h-2.5 w-2.5 rounded-full border border-white/30" />
//                     <span className="h-2.5 w-2.5 rounded-full border border-white/30" />
//                     <div className="ml-3 h-5 flex-1 rounded bg-white/[0.06]" />
//                   </div>
//                   <div className="relative aspect-[16/10] overflow-hidden">
//                     <img
//                       src={project.image}
//                       alt={`${project.name} — concept preview`}
//                       loading="lazy"
//                       className="absolute inset-0 h-full w-full object-cover opacity-25 transition-all duration-700 ease-out group-hover:scale-[1.06] group-hover:opacity-40"
//                       style={{ filter: MONO_FILTER }}
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
//                     <div className="relative h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
//                       <BrowserMockup seed={i} />
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mt-6 flex items-start justify-between gap-4">
//                   <div>
//                     <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/40">
//                       {project.category} · {project.concept}
//                     </p>
//                     <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white transition-all duration-300 group-hover:shimmer-text">
//                       {project.name}
//                     </h3>
//                   </div>
//                 </div>
//                 <p className="mt-3 max-w-lg text-sm leading-relaxed text-soft">{project.description}</p>
//                 <div className="mt-4 flex flex-wrap gap-2">
//                   {project.technologies.map((tech) => (
//                     <span
//                       key={tech}
//                       className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/60"
//                     >
//                       {tech}
//                     </span>
//                   ))}
//                 </div>
//                 <a
//                   href="#contact"
//                   className="group/link mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-opacity hover:opacity-70"
//                 >
//                   View Project
//                   <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
//                 </a>
//               </motion.article>
//             ))}
//           </AnimatePresence>
//         </motion.div>

//         <Reveal>
//           <p className="mt-14 text-xs leading-relaxed text-white/40">
//             Projects shown are clearly labeled concept work, created to demonstrate our approach. Client projects and
//             results will be featured once published.
//           </p>
//         </Reveal>
//       </div>
//     </section>
//   );
// }

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { IMAGES } from "@/lib/images";

const categories = [
  "All Projects",
  "Websites",
  "E-commerce",
  "Web Applications",
  "AI Solutions",
] as const;

interface Project {
  name: string;
  year: string;
  category: Exclude<(typeof categories)[number], "All Projects">;
  description: string;
  technologies: string[];
  concept: string;
  bgImage: string;
  previewImage: string;
}

const projects: Project[] = [
  {
    name: "Meridian Studio",
    year: "2025",
    category: "Websites",
    description:
      "A minimal marketing site for a design consultancy, built around bold typography and fast, fluid navigation.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    concept: "Concept Project",
    bgImage: IMAGES.projectOneBg,
    previewImage: IMAGES.projectOne,
  },
  {
    name: "Northline Store",
    year: "2025",
    category: "E-commerce",
    description:
      "A conversion-focused online store with streamlined product discovery and a friction-free checkout.",
    technologies: ["Next.js", "Stripe", "PostgreSQL"],
    concept: "Concept Project",
    bgImage: IMAGES.projectTwoBg,
    previewImage: IMAGES.projectTwo,
  },
  {
    name: "Atlas Dashboard",
    year: "2026",
    category: "Web Applications",
    description:
      "An operations dashboard that turns scattered business data into clear, actionable views.",
    technologies: ["React", "Node.js", "SQLite"],
    concept: "Concept Project",
    bgImage: IMAGES.projectThreeBg,
    previewImage: IMAGES.projectThree,
  },
  {
    name: "Veridian Assist",
    year: "2026",
    category: "AI Solutions",
    description:
      "An AI-powered support assistant that answers customer questions and routes complex cases to teams.",
    technologies: ["OpenAI", "Python", "React"],
    concept: "Concept Project",
    bgImage: IMAGES.projectFourBg,
    previewImage: IMAGES.projectFour,
  },
  {
    name: "Harbor & Co.",
    year: "2025",
    category: "Websites",
    description:
      "An editorial-style brand site with immersive scrolling and a strong visual hierarchy.",
    technologies: ["Astro", "Tailwind CSS"],
    concept: "Concept Project",
    bgImage: IMAGES.heroTwilight,
    previewImage: IMAGES.projectOne,
  },
  {
    name: "Cartel Market",
    year: "2026",
    category: "E-commerce",
    description:
      "A multi-vendor marketplace with seller portals, unified inventory, and split payments.",
    technologies: ["Next.js", "PostgreSQL", "Redis"],
    concept: "Concept Project",
    bgImage: IMAGES.pricingSky,
    previewImage: IMAGES.projectTwo,
  },
];

function BrowserMockup({ seed }: { seed: number }) {
  const layouts = [
    <div className="flex h-full flex-col gap-[6%] p-[8%]">
      <div className="flex items-center justify-between">
        <div className="h-[7%] min-h-[6px] w-1/4 rounded bg-white/75" />
        <div className="flex gap-[4%]">
          <div className="h-[5px] w-6 rounded bg-white/30" />
          <div className="h-[5px] w-6 rounded bg-white/30" />
          <div className="h-[5px] w-6 rounded bg-white/30" />
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-[8%]">
        <div className="h-[14%] min-h-[10px] w-3/4 rounded bg-white/85" />
        <div className="h-[14%] min-h-[10px] w-1/2 rounded bg-violetBright/60" />
        <div className="h-[9%] min-h-[8px] w-1/4 rounded-full bg-violetGlow/90" />
      </div>
      <div className="flex gap-[3%]">
        <div className="h-8 flex-1 rounded bg-white/10" />
        <div className="h-8 flex-1 rounded bg-white/10" />
        <div className="h-8 flex-1 rounded bg-white/10" />
      </div>
    </div>,
    <div className="flex h-full flex-col gap-[6%] p-[8%]">
      <div className="flex items-center justify-between">
        <div className="h-[7%] min-h-[6px] w-1/5 rounded bg-white/75" />
        <div className="h-[9%] min-h-[8px] w-1/6 rounded-full bg-violetGlow/90" />
      </div>
      <div className="grid flex-1 grid-cols-3 gap-[4%]">
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <div
            key={n}
            className={`rounded ${n === seed % 6 ? "bg-violetBright/45" : "bg-white/12"}`}
          />
        ))}
      </div>
    </div>,
    <div className="flex h-full gap-[5%] p-[6%]">
      <div className="flex w-1/5 flex-col gap-[10%] rounded bg-white/10 p-[6%]">
        {[0, 1, 2, 3].map((n) => (
          <div key={n} className="h-[5px] rounded bg-white/35" />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-[6%]">
        <div className="h-[12%] min-h-[8px] w-1/2 rounded bg-white/65" />
        <div className="flex flex-1 gap-[5%]">
          <div
            className={`flex-1 rounded ${seed % 2 ? "bg-violetBright/35" : "bg-white/15"}`}
          />
          <div className="flex-1 rounded bg-white/15" />
        </div>
        <div className="h-1/3 rounded bg-white/12" />
      </div>
    </div>,
  ];
  return layouts[seed % layouts.length];
}

export function Portfolio() {
  const [active, setActive] =
    useState<(typeof categories)[number]>("All Projects");
  const reduce = useReducedMotion();

  const filtered = projects.filter(
    (p) => active === "All Projects" || p.category === active,
  );

  return (
    <section
      id="portfolio"
      className="relative border-t border-white/[0.06] bg-obsidian"
    >
      <div className="site-frame mx-auto max-w-6xl px-6 py-28 lg:px-10 lg:py-36">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <p className="font-script-eyebrow mb-2 text-2xl text-violetBright sm:text-3xl">
                Selected projects
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-serif-display text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Work that speaks louder
                <br />
                than any words
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                A showcase of our approach to design, development, and digital
                innovation.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.18}>
            <Button href="#contact" variant="secondary" icon="arrow">
              Start a Project
            </Button>
          </Reveal>
        </div>

        {/* Category Filter Tabs */}
        <Reveal delay={0.2}>
          <div
            className="mt-12 flex flex-wrap gap-3"
            role="tablist"
            aria-label="Project categories"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={`rounded-full border px-5 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violetBright ${
                  active === cat
                    ? "btn-violet-glow border-violetBright text-white"
                    : "border-white/15 bg-surface text-muted hover:border-violetBright/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Filtered Projects Grid */}
        <motion.div layout className="mt-14 grid gap-12 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                key={project.name}
                layout
                initial={reduce ? undefined : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface transition-all duration-500 group-hover:border-violetBright/40 group-hover:shadow-[0_0_50px_rgba(139,44,245,0.2)]">
                  <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full border border-white/30" />
                    <span className="h-2.5 w-2.5 rounded-full border border-white/30" />
                    <span className="h-2.5 w-2.5 rounded-full border border-white/30" />
                    <div className="ml-3 h-4 flex-1 rounded bg-white/[0.06]" />
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden p-5 sm:p-7">
                    <img
                      src={project.bgImage}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="absolute inset-0 h-full w-full scale-105 object-cover opacity-55 blur-[2px] transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-obsidian/45" />
                    <div className="relative h-full w-full overflow-hidden rounded-lg border border-white/15 bg-obsidian/70 backdrop-blur-sm transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                      <BrowserMockup seed={i} />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-serif-display text-2xl text-white">
                    {project.name} [{project.year}]
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    [ {project.category} · {project.concept} ]
                  </p>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-soft">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/12 bg-surface px-3 py-1 text-[11px] text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="group/link mt-5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-violetBright transition-opacity hover:opacity-80"
                >
                  View Project
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </a>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal>
          <p className="mt-14 text-xs leading-relaxed text-muted">
            Projects shown are clearly labeled concept work, created to
            demonstrate our approach. Client projects and results will be
            featured once published.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
