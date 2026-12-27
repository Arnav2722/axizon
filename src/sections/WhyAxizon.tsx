// import { useRef, useState } from 'react';
// import { Reveal, SectionHeading } from '@/components/Reveal';
// import { IMAGES, MONO_FILTER } from '@/lib/images';

// const advantages = [
//   {
//     title: 'Premium Quality',
//     description: 'International-standard design and development with attention to every detail.',
//     image: IMAGES.archFacade,
//   },
//   {
//     title: 'Competitive Pricing',
//     description: 'Premium digital solutions without unnecessary agency overhead.',
//     image: IMAGES.archCircle,
//   },
//   {
//     title: 'Custom Development',
//     description: 'Solutions tailored to your business rather than generic, recycled templates.',
//     image: IMAGES.archDome,
//   },
//   {
//     title: 'Business-Focused Approach',
//     description: 'Every website is designed around your business goals, customer experience, and growth.',
//     image: IMAGES.archMinimal,
//   },
//   {
//     title: 'Modern Technology',
//     description: 'Scalable, secure, and maintainable solutions built using modern technology.',
//     image: IMAGES.ceiling,
//   },
//   {
//     title: 'Reliable Support',
//     description: 'Clear communication, transparent processes, and dependable post-launch assistance.',
//     image: IMAGES.archShadow,
//   },
// ];

// /** Card with a light that follows the cursor across its surface. */
// function SpotlightCard({ item, index }: { item: (typeof advantages)[number]; index: number }) {
//   const ref = useRef<HTMLDivElement>(null);
//   const [pos, setPos] = useState({ x: 50, y: 50 });

//   const onMove = (e: React.MouseEvent) => {
//     const rect = ref.current?.getBoundingClientRect();
//     if (!rect) return;
//     setPos({
//       x: ((e.clientX - rect.left) / rect.width) * 100,
//       y: ((e.clientY - rect.top) / rect.height) * 100,
//     });
//   };

//   return (
//     <Reveal delay={index * 0.06}>
//       <div
//         ref={ref}
//         onMouseMove={onMove}
//         className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors duration-500 hover:border-white/30"
//       >
//         {/* cursor light */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
//           style={{
//             background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.1), transparent 60%)`,
//           }}
//         />
//         {/* monochrome photo, revealed on hover */}
//         <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
//           <img
//             src={item.image}
//             alt=""
//             loading="lazy"
//             className="h-full w-full object-cover opacity-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-[0.12]"
//             style={{ filter: MONO_FILTER }}
//           />
//         </div>

//         <div className="relative flex h-full flex-col p-8">
//           <span className="font-mono text-xs text-white/30">{String(index + 1).padStart(2, '0')}</span>
//           <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-white">{item.title}</h3>
//           <p className="mt-3 leading-relaxed text-soft">{item.description}</p>
//           <span
//             aria-hidden="true"
//             className="mt-8 h-px w-full bg-gradient-to-r from-white/30 to-transparent transition-all duration-500 group-hover:from-white/70"
//           />
//         </div>
//       </div>
//     </Reveal>
//   );
// }

// export function WhyAxizon() {
//   return (
//     <section id="why-axizon" className="relative bg-black py-28 lg:py-36">
//       <div className="mx-auto max-w-7xl px-6 lg:px-10">
//         <SectionHeading
//           eyebrow="Why Choose Axizon"
//           title={
//             <>
//               Better Quality.
//               <br />
//               <span className="sheen-text">Smarter Investment.</span>
//             </>
//           }
//           description="We believe exceptional digital solutions shouldn't come with an unreasonable price tag."
//         />

//         <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//           {advantages.map((item, i) => (
//             <SpotlightCard key={item.title} item={item} index={i} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import { useRef, useState } from "react";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { IMAGES } from "@/lib/images";

const advantages = [
  {
    title: "Premium Quality",
    description:
      "International-standard design and development with attention to every detail.",
    image: IMAGES.projectOneBg,
  },
  {
    title: "Competitive Pricing",
    description:
      "Premium digital solutions without unnecessary agency overhead.",
    image: IMAGES.heroTwilight,
  },
  {
    title: "Custom Development",
    description:
      "Solutions tailored to your business rather than generic, recycled templates.",
    image: IMAGES.projectTwoBg,
  },
  {
    title: "Business-Focused Approach",
    description:
      "Every website is designed around your business goals, customer experience, and growth.",
    image: IMAGES.projectThreeBg,
  },
  {
    title: "Modern Technology",
    description:
      "Scalable, secure, and maintainable solutions built using modern technology.",
    image: IMAGES.projectFourBg,
  },
  {
    title: "Reliable Support",
    description:
      "Clear communication, transparent processes, and dependable post-launch assistance.",
    image: IMAGES.pricingSky,
  },
];

/** Card with a purple radial light that follows the cursor across its surface. */
function SpotlightCard({
  item,
  index,
}: {
  item: (typeof advantages)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <Reveal delay={index * 0.06}>
      <div
        ref={ref}
        onMouseMove={onMove}
        className="card-dark group relative h-full overflow-hidden rounded-2xl transition-all duration-500 hover:border-violetBright/45 hover:shadow-[0_0_40px_rgba(139,44,245,0.16)]"
      >
        {/* Cursor-tracking violet light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, rgba(168,85,247,0.18), transparent 60%)`,
          }}
        />
        {/* Twilight backdrop revealed on hover */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <img
            src={item.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover opacity-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-[0.16]"
          />
        </div>

        <div className="relative flex h-full flex-col p-8">
          <span className="font-mono text-xs tracking-[0.2em] text-muted transition-colors group-hover:text-violetBright">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-serif-display mt-5 text-3xl font-normal tracking-tight text-white">
            {item.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-soft">
            {item.description}
          </p>
          <span
            aria-hidden="true"
            className="mt-auto pt-8 block h-px w-full bg-gradient-to-r from-violetBright/40 to-transparent transition-all duration-500 group-hover:from-violetBright/85"
          />
        </div>
      </div>
    </Reveal>
  );
}

export function WhyAxizon() {
  return (
    <section
      id="why-axizon"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-violetGlow/12 blur-[120px]"
      />
      <div className="site-frame relative mx-auto max-w-6xl px-6 py-28 lg:px-10 lg:py-36">
        <SectionHeading
          eyebrow="Why choose Axizon"
          title={
            <>
              Better Quality.{" "}
              <span className="italic text-[#d8b4fe]">Smarter Investment.</span>
            </>
          }
          description="We believe exceptional digital solutions shouldn't come with an unreasonable price tag."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item, i) => (
            <SpotlightCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
