import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus, ArrowUpRight } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/Reveal';
import { IMAGES, MONO_FILTER } from '@/lib/images';

const services = [
  {
    name: 'Website Development',
    tagline: 'Custom, responsive, fast, and SEO-friendly websites designed to convert visitors into customers.',
    details:
      'From marketing sites to complex platforms, we build performant, accessible, search-optimized websites. Every project ships with clean code, fast load times, and a structure designed to turn traffic into enquiries.',
    image: IMAGES.archLines,
  },
  {
    name: 'UI/UX Design',
    tagline: 'Intuitive, modern, and visually compelling digital experiences.',
    details:
      'We design interfaces that feel effortless. Research, wireframing, and rapid prototyping lead to polished, conversion-focused designs your users understand instantly.',
    image: IMAGES.archGeometric,
  },
  {
    name: 'E-commerce Development',
    tagline: 'Fully functional online stores with seamless shopping and checkout experiences.',
    details:
      'Product catalogs, secure payments, inventory flows, and checkout journeys engineered to reduce friction and cart abandonment — built on platforms that scale with your sales.',
    image: IMAGES.ecommerce,
  },
  {
    name: 'Custom Software Development',
    tagline: 'Business-specific applications, dashboards, portals, and automation systems.',
    details:
      'Off-the-shelf tools rarely fit. We design and build software shaped around your workflows — internal dashboards, client portals, booking systems, and process automation.',
    image: IMAGES.codeDark,
  },
  {
    name: 'AI & Machine Learning Solutions',
    tagline: 'Intelligent automation, AI-powered applications, and custom machine learning solutions.',
    details:
      'Practical AI, not buzzwords: chat assistants, intelligent search, document processing, recommendation engines, and predictive features integrated into the products you already run.',
    image: IMAGES.lightFlow,
  },
  {
    name: 'Website Redesign',
    tagline: 'Modernize outdated websites into premium, high-performance digital experiences.',
    details:
      'We rebuild legacy sites with modern design, faster performance, stronger SEO, and a clear information architecture — preserving what works and replacing what doesn\'t.',
    image: IMAGES.motionArch,
  },
  {
    name: 'Website Maintenance',
    tagline: 'Ongoing updates, technical support, performance improvements, and maintenance.',
    details:
      'Launch is the beginning. We keep your site secure, updated, and fast with dependable ongoing support plans tailored to how often your site changes.',
    image: IMAGES.nightLights,
  },
];

export function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section id="services" className="relative bg-black py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              What We <span className="sheen-text">Do</span>
            </>
          }
        />

        <div className="mt-16 border-t border-white/10">
          {services.map((service, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={service.name} delay={Math.min(i * 0.04, 0.2)}>
                <div className="group/row relative overflow-hidden border-b border-white/10">
                  {/* hover glow wash */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/[0.06] via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/row:opacity-100"
                  />
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    className="relative flex w-full items-center gap-6 py-8 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-4"
                  >
                    <span className="hidden font-mono text-xs text-white/30 sm:block">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`flex-1 font-display text-2xl font-semibold tracking-tight transition-all duration-300 sm:text-3xl ${
                        open ? 'shimmer-text' : 'text-white group-hover/row:translate-x-2'
                      }`}
                    >
                      {service.name}
                    </span>
                    <motion.span
                      animate={{ rotate: open ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-shadow duration-300 ${
                        open ? 'border-white glow-ring' : 'border-white/20'
                      } text-white`}
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={reduce ? undefined : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
                        className="relative overflow-hidden"
                      >
                        <div className="grid gap-8 pb-10 sm:px-4 md:grid-cols-[1fr_1.2fr] md:gap-12">
                          <div className="relative overflow-hidden rounded-xl border border-white/10">
                            <img
                              src={service.image}
                              alt={`${service.name} — abstract monochrome visual`}
                              loading="lazy"
                              className="aspect-[16/9] h-full w-full object-cover opacity-60"
                              style={{ filter: MONO_FILTER }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                          </div>
                          <div className="flex flex-col justify-center">
                            <p className="leading-relaxed text-soft">{service.tagline}</p>
                            <p className="mt-4 text-sm leading-relaxed text-white/60">{service.details}</p>
                            <a
                              href="#contact"
                              className="group/link mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-opacity hover:opacity-70"
                            >
                              Learn More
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
