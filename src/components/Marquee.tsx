const words = ['Website Development', 'UI/UX Design', 'E-commerce', 'Custom Software', 'AI Solutions', 'Digital Transformation'];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-black py-6" aria-hidden="true">
      <div className="animate-marquee-slow flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((word, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-display text-xl font-semibold uppercase tracking-[0.2em] text-white/25 sm:text-2xl">
              {word}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black to-transparent" />
    </div>
  );
}
