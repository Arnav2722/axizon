// import { useState } from 'react';
// import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
// import { Plus, ArrowUpRight } from 'lucide-react';
// import { Reveal, SectionHeading } from '@/components/Reveal';
// import { IMAGES, MONO_FILTER } from '@/lib/images';

// const services = [
//   {
//     name: 'Website Development',
//     tagline: 'Custom, responsive, fast, and SEO-friendly websites designed to convert visitors into customers.',
//     details:
//       'From marketing sites to complex platforms, we build performant, accessible, search-optimized websites. Every project ships with clean code, fast load times, and a structure designed to turn traffic into enquiries.',
//     image: IMAGES.archLines,
//   },
//   {
//     name: 'UI/UX Design',
//     tagline: 'Intuitive, modern, and visually compelling digital experiences.',
//     details:
//       'We design interfaces that feel effortless. Research, wireframing, and rapid prototyping lead to polished, conversion-focused designs your users understand instantly.',
//     image: IMAGES.archGeometric,
//   },
//   {
//     name: 'E-commerce Development',
//     tagline: 'Fully functional online stores with seamless shopping and checkout experiences.',
//     details:
//       'Product catalogs, secure payments, inventory flows, and checkout journeys engineered to reduce friction and cart abandonment — built on platforms that scale with your sales.',
//     image: IMAGES.ecommerce,
//   },
//   {
//     name: 'Custom Software Development',
//     tagline: 'Business-specific applications, dashboards, portals, and automation systems.',
//     details:
//       'Off-the-shelf tools rarely fit. We design and build software shaped around your workflows — internal dashboards, client portals, booking systems, and process automation.',
//     image: IMAGES.codeDark,
//   },
//   {
//     name: 'AI & Machine Learning Solutions',
//     tagline: 'Intelligent automation, AI-powered applications, and custom machine learning solutions.',
//     details:
//       'Practical AI, not buzzwords: chat assistants, intelligent search, document processing, recommendation engines, and predictive features integrated into the products you already run.',
//     image: IMAGES.lightFlow,
//   },
//   {
//     name: 'Website Redesign',
//     tagline: 'Modernize outdated websites into premium, high-performance digital experiences.',
//     details:
//       'We rebuild legacy sites with modern design, faster performance, stronger SEO, and a clear information architecture — preserving what works and replacing what doesn\'t.',
//     image: IMAGES.motionArch,
//   },
//   {
//     name: 'Website Maintenance',
//     tagline: 'Ongoing updates, technical support, performance improvements, and maintenance.',
//     details:
//       'Launch is the beginning. We keep your site secure, updated, and fast with dependable ongoing support plans tailored to how often your site changes.',
//     image: IMAGES.nightLights,
//   },
// ];

// export function Services() {
//   const [openIndex, setOpenIndex] = useState<number | null>(0);
//   const reduce = useReducedMotion();

//   return (
//     <section id="services" className="relative bg-black py-28 lg:py-36">
//       <div className="mx-auto max-w-7xl px-6 lg:px-10">
//         <SectionHeading
//           eyebrow="Services"
//           title={
//             <>
//               What We <span className="sheen-text">Do</span>
//             </>
//           }
//         />

//         <div className="mt-16 border-t border-white/10">
//           {services.map((service, i) => {
//             const open = openIndex === i;
//             return (
//               <Reveal key={service.name} delay={Math.min(i * 0.04, 0.2)}>
//                 <div className="group/row relative overflow-hidden border-b border-white/10">
//                   {/* hover glow wash */}
//                   <div
//                     aria-hidden="true"
//                     className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/[0.06] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/row:opacity-100"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setOpenIndex(open ? null : i)}
//                     aria-expanded={open}
//                     className="relative flex w-full items-center gap-6 py-8 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-4"
//                   >
//                     <span className="hidden font-mono text-xs text-white/30 sm:block">
//                       {String(i + 1).padStart(2, '0')}
//                     </span>
//                     <span
//                       className={`flex-1 font-display text-2xl font-semibold tracking-tight transition-all duration-300 sm:text-3xl ${
//                         open ? 'shimmer-text' : 'text-white group-hover/row:translate-x-2'
//                       }`}
//                     >
//                       {service.name}
//                     </span>
//                     <motion.span
//                       animate={{ rotate: open ? 45 : 0 }}
//                       transition={{ duration: 0.3 }}
//                       className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-shadow duration-300 ${
//                         open ? 'border-white glow-ring' : 'border-white/20'
//                       } text-white`}
//                     >
//                       <Plus className="h-4 w-4" />
//                     </motion.span>
//                   </button>

//                   <AnimatePresence initial={false}>
//                     {open && (
//                       <motion.div
//                         initial={reduce ? undefined : { height: 0, opacity: 0 }}
//                         animate={{ height: 'auto', opacity: 1 }}
//                         exit={reduce ? undefined : { height: 0, opacity: 0 }}
//                         transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
//                         className="relative overflow-hidden"
//                       >
//                         <div className="grid gap-8 pb-10 sm:px-4 md:grid-cols-[1fr_1.2fr] md:gap-12">
//                           <div className="relative overflow-hidden rounded-xl border border-white/10">
//                             <img
//                               src={service.image}
//                               alt={`${service.name} — abstract monochrome visual`}
//                               loading="lazy"
//                               className="aspect-[16/9] h-full w-full object-cover opacity-60"
//                               style={{ filter: MONO_FILTER }}
//                             />
//                             <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
//                           </div>
//                           <div className="flex flex-col justify-center">
//                             <p className="leading-relaxed text-soft">{service.tagline}</p>
//                             <p className="mt-4 text-sm leading-relaxed text-white/60">{service.details}</p>
//                             <a
//                               href="#contact"
//                               className="group/link mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-opacity hover:opacity-70"
//                             >
//                               Learn More
//                               <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
//                             </a>
//                           </div>
//                         </div>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               </Reveal>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }


import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { IMAGES } from "@/lib/images";

const coreNodes = [
  {
    number: "[01]",
    title: "Web Development",
    position: "md:col-start-2 md:row-start-1 md:translate-y-4",
  },
  {
    number: "[02]",
    title: "UI/UX Design",
    position: "md:col-start-1 md:row-start-2 md:translate-x-6",
  },
  {
    number: "[03]",
    title: "Custom Software",
    position: "md:col-start-3 md:row-start-2 md:-translate-x-6",
  },
  {
    number: "[04]",
    title: "AI & Automation",
    position: "md:col-start-2 md:row-start-3 md:-translate-y-4",
  },
];

const services = [
  {
    name: "Website Development",
    tagline:
      "Custom, responsive, fast, and SEO-friendly websites designed to convert visitors into customers.",
    details:
      "From marketing sites to complex platforms, we build performant, accessible, search-optimized websites. Every project ships with clean code, fast load times, and a structure designed to turn traffic into enquiries.",
    image: IMAGES.projectOneBg,
  },
  {
    name: "UI/UX Design",
    tagline: "Intuitive, modern, and visually compelling digital experiences.",
    details:
      "We design interfaces that feel effortless. Research, wireframing, and rapid prototyping lead to polished, conversion-focused designs your users understand instantly.",
    image: IMAGES.projectTwoBg,
  },
  {
    name: "E-commerce Development",
    tagline:
      "Fully functional online stores with seamless shopping and checkout experiences.",
    details:
      "Product catalogs, secure payments, inventory flows, and checkout journeys engineered to reduce friction and cart abandonment — built on platforms that scale with your sales.",
    image: IMAGES.projectTwo,
  },
  {
    name: "Custom Software Development",
    tagline:
      "Business-specific applications, dashboards, portals, and automation systems.",
    details:
      "Off-the-shelf tools rarely fit. We design and build software shaped around your workflows — internal dashboards, client portals, booking systems, and process automation.",
    image: IMAGES.projectFour,
  },
  {
    name: "AI & Machine Learning Solutions",
    tagline:
      "Intelligent automation, AI-powered applications, and custom machine learning solutions.",
    details:
      "Practical AI, not buzzwords: chat assistants, intelligent search, document processing, recommendation engines, and predictive features integrated into the products you already run.",
    image: IMAGES.processBanner,
  },
  {
    name: "Website Redesign",
    tagline:
      "Modernize outdated websites into premium, high-performance digital experiences.",
    details:
      "We rebuild legacy sites with modern design, faster performance, stronger SEO, and a clear information architecture — preserving what works and replacing what doesn't.",
    image: IMAGES.heroTwilight,
  },
  {
    name: "Website Maintenance",
    tagline:
      "Ongoing updates, technical support, performance improvements, and maintenance.",
    details:
      "Launch is the beginning. We keep your site secure, updated, and fast with dependable ongoing support plans tailored to how often your site changes.",
    image: IMAGES.pricingSky,
  },
];

export function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgba(139,44,245,0.2),transparent_70%)]"
      />

      <div className="site-frame mx-auto max-w-6xl px-6 py-28 lg:px-10 lg:py-36">
        <div className="text-center">
          <Reveal>
            <p className="font-script-eyebrow mb-2 text-2xl text-violetBright sm:text-3xl">
              What we do
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-serif-display mx-auto max-w-xl text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Digital services tailored to your unique needs
            </h2>
          </Reveal>
        </div>

        {/* Dribbble circular node hexagonal diagram */}
        <div className="relative mx-auto mt-16 flex max-w-3xl items-center justify-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 600 540"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
            fill="none"
          >
            <polygon
              points="300,10 560,150 560,390 300,530 40,390 40,150"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1"
            />
            <polygon
              points="300,50 520,170 520,370 300,490 80,370 80,170"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1"
            />
            <line
              x1="300"
              y1="10"
              x2="300"
              y2="530"
              stroke="rgba(255,255,255,0.12)"
            />
          </svg>

          <div className="relative z-10 grid w-full grid-cols-1 place-items-center gap-6 sm:grid-cols-2 md:grid-cols-3 md:grid-rows-3 md:gap-0">
            {coreNodes.map((node, index) => (
              <Reveal
                key={node.title}
                delay={index * 0.08}
                className={node.position}
              >
                <div className="group flex h-52 w-52 flex-col items-center justify-center rounded-full border border-white/10 bg-surface/95 p-6 text-center backdrop-blur-sm transition-all duration-500 hover:border-violetBright/50 hover:shadow-[0_0_40px_rgba(168,85,247,0.25)]">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-muted transition-colors group-hover:text-violetBright">
                    {node.number}
                  </span>
                  <h3 className="font-serif-display mt-3 text-2xl text-white sm:text-[1.75rem]">
                    {node.title}
                  </h3>
                </div>
              </Reveal>
            ))}

            <div className="hidden md:col-start-2 md:row-start-2 md:flex md:items-center md:justify-center">
              <div className="relative rounded-full p-1 ring-2 ring-violetBright/45 shadow-[0_0_32px_rgba(168,85,247,0.45)]">
                <img
                  src={IMAGES.avatarMain}
                  alt="Axizon"
                  className="h-16 w-16 rounded-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full expandable accordion for all 7 services */}
        <div className="mt-24 border-t border-white/10">
          {services.map((service, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={service.name} delay={Math.min(i * 0.04, 0.2)}>
                <div className="group/row relative overflow-hidden border-b border-white/10">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-violetGlow/[0.1] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/row:opacity-100"
                  />
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    className="relative flex w-full items-center gap-6 py-7 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violetBright sm:px-4"
                  >
                    <span className="hidden font-mono text-xs text-muted sm:block">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-serif-display flex-1 text-2xl tracking-tight transition-all duration-300 sm:text-3xl ${
                        open
                          ? "text-[#d8b4fe]"
                          : "text-white group-hover/row:translate-x-2"
                      }`}
                    >
                      {service.name}
                    </span>
                    <motion.span
                      animate={{ rotate: open ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        open
                          ? "border-violetBright bg-violetGlow/20 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                          : "border-white/20 text-white/80"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={reduce ? undefined : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.21, 0.47, 0.32, 0.98],
                        }}
                        className="relative overflow-hidden"
                      >
                        <div className="grid gap-8 pb-10 sm:px-4 md:grid-cols-[1fr_1.2fr] md:gap-12">
                          <div className="relative overflow-hidden rounded-xl border border-white/10">
                            <img
                              src={service.image}
                              alt={`${service.name} visual`}
                              loading="lazy"
                              className="aspect-[16/9] h-full w-full object-cover opacity-80"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 to-transparent" />
                          </div>
                          <div className="flex flex-col justify-center">
                            <p className="leading-relaxed text-white/90">
                              {service.tagline}
                            </p>
                            <p className="mt-4 text-sm leading-relaxed text-muted">
                              {service.details}
                            </p>
                            <a
                              href="#contact"
                              className="group/link mt-6 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-violetBright transition-opacity hover:opacity-80"
                            >
                              Discuss this service
                              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
