// const words = ['Website Development', 'UI/UX Design', 'E-commerce', 'Custom Software', 'AI Solutions', 'Digital Transformation'];

// export function Marquee() {
//   const row = [...words, ...words];
//   return (
//     <div className="relative overflow-hidden border-y border-white/10 bg-black py-6" aria-hidden="true">
//       <div className="animate-marquee-slow flex w-max items-center gap-10 whitespace-nowrap">
//         {row.map((word, i) => (
//           <span key={i} className="flex items-center gap-10">
//             <span className="font-display text-xl font-semibold uppercase tracking-[0.2em] text-white/25 sm:text-2xl">
//               {word}
//             </span>
//             <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
//           </span>
//         ))}
//       </div>
//       <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent" />
//       <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent" />
//     </div>
//   );
// }


const words = [
  "Website Development",
  "UI/UX Design",
  "E-commerce",
  "Custom Software",
  "AI Solutions",
  "Brand Identity",
];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <div
      className="relative overflow-hidden border-y border-white/[0.06] bg-obsidian py-6"
      aria-hidden="true"
    >
      <div className="animate-marquee-slow flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((word, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-serif-display text-2xl tracking-wide text-white/35 sm:text-3xl">
              {word}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-violetBright/70 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-obsidian to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-obsidian to-transparent" />
    </div>
  );
}
