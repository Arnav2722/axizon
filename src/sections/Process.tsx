import { Reveal, SectionHeading } from '@/components/Reveal';

const steps = [
  { number: '01', title: 'Discovery', description: 'Understanding your business, requirements, and objectives.' },
  { number: '02', title: 'Strategy', description: 'Planning the website structure, functionality, and user experience.' },
  { number: '03', title: 'Design', description: 'Creating a premium visual identity and intuitive interface.' },
  { number: '04', title: 'Development', description: 'Building, testing, and optimizing the complete solution.' },
  { number: '05', title: 'Launch & Support', description: 'Deploying the project and providing ongoing assistance.' },
];

export function Process() {
  return (
    <section id="process" className="relative bg-black py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Our Process"
          title={
            <>
              From Idea <span className="sheen-text">to Launch</span>
            </>
          }
        />

        <div className="relative mt-20">
          {/* thin connecting line */}
          <div aria-hidden="true" className="absolute left-[27px] top-0 h-full w-px bg-white/10 sm:left-1/2" />

          <div className="space-y-16">
            {steps.map((step, i) => {
              const alignLeft = i % 2 === 0;
              return (
                <Reveal key={step.number} delay={0.05}>
                  <div className={`relative flex gap-8 sm:w-1/2 ${alignLeft ? 'sm:pr-14' : 'sm:ml-auto sm:pl-14'}`}>
                    {/* node on the line */}
                    <div
                      aria-hidden="true"
                      className={`absolute top-3 h-3.5 w-3.5 rounded-full border border-white/40 bg-black left-5 sm:top-6 ${
                        alignLeft ? 'sm:-right-[7px]' : 'sm:-left-[7px]'
                      }`}
                    />
                    <div className="pl-14 sm:pl-0">
                      <span className="outline-text font-display text-6xl font-bold leading-none transition-all duration-500 hover:text-white sm:text-7xl">
                        {step.number}
                      </span>
                      <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-sm leading-relaxed text-soft">{step.description}</p>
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
