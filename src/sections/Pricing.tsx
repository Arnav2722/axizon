import { Check, Minus } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/Reveal';

const rows = [
  { feature: 'Development Cost', traditional: 'Often Higher', axizon: 'Competitive' },
  { feature: 'Communication', traditional: 'Multiple Layers', axizon: 'Direct' },
  { feature: 'Customization', traditional: 'Varies', axizon: 'Tailored' },
  { feature: 'Project Flexibility', traditional: 'Varies', axizon: 'Flexible' },
  { feature: 'Design Quality', traditional: 'Varies', axizon: 'Premium-Focused' },
  { feature: 'Support', traditional: 'Package Dependent', axizon: 'Flexible Options' },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative bg-black py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Why Our Pricing Makes Sense"
          title={
            <>
              Premium Results.
              <br />
              <span className="sheen-text">Competitive Pricing.</span>
            </>
          }
          description="We deliver high-quality digital solutions at competitive prices through efficient development, direct communication, and reduced operational overhead — genuine value, not just the lowest number."
        />

        <Reveal delay={0.15}>
          <div className="mt-16 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/20">
                  <th scope="col" className="py-5 pr-6 text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                    Feature
                  </th>
                  <th scope="col" className="py-5 pr-6 text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                    Traditional Agencies
                  </th>
                  <th scope="col" className="py-5 text-xs font-semibold uppercase tracking-[0.25em]">
                    <span className="shimmer-text">Axizon</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.feature} className="border-b border-white/10 transition-colors hover:bg-white/[0.03]">
                    <th scope="row" className="py-5 pr-6 text-sm font-medium text-white">
                      {row.feature}
                    </th>
                    <td className="py-5 pr-6 text-sm text-white/50">
                      <span className="inline-flex items-center gap-2">
                        <Minus className="h-3.5 w-3.5 text-white/30" />
                        {row.traditional}
                      </span>
                    </td>
                    <td className="py-5 text-sm font-medium text-white">
                      <span className="inline-flex items-center gap-2 rounded-lg px-2 py-1 transition-all duration-300 hover:bg-white/5 hover:shadow-[0_0_20px_rgba(255,255,255,0.08)]">
                        <Check className="h-4 w-4 text-white" />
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
