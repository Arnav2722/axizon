// import { useState } from 'react';
// import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
// import { Plus } from 'lucide-react';
// import { Reveal, SectionHeading } from '@/components/Reveal';

// const faqs = [
//   {
//     question: 'Do you work with international clients?',
//     answer:
//       'Yes. Axizon is an India-based agency serving clients worldwide. We work across time zones with clear, scheduled communication so distance never affects the quality or pace of your project.',
//   },
//   {
//     question: 'How much does a website cost?',
//     answer:
//       'Every project is scoped individually based on size, features, and complexity. After a short discovery conversation we provide a clear, itemized quote — no hidden costs, no surprises. Our overhead structure lets us stay competitive without cutting quality.',
//   },
//   {
//     question: 'How long does website development take?',
//     answer:
//       'A focused marketing website typically takes a few weeks from kickoff to launch. Larger e-commerce builds, web applications, or custom software take longer depending on scope. We agree on a realistic timeline together before any work begins.',
//   },
//   {
//     question: 'Will I own my website after completion?',
//     answer:
//       'Yes. Once the project is complete and settled, you receive full ownership of the final product, including code and content, as agreed in the project terms.',
//   },
//   {
//     question: 'Do you provide website maintenance?',
//     answer:
//       'Yes. We offer ongoing maintenance covering updates, security, performance improvements, and content changes, with flexible arrangements depending on how frequently your site evolves.',
//   },
//   {
//     question: 'Can you redesign my existing website?',
//     answer:
//       'Absolutely. We evaluate your current site, keep what is working, and rebuild the rest into a modern, fast, high-performing experience — with careful attention to preserving your search rankings and existing content.',
//   },
//   {
//     question: 'Do you offer custom software development?',
//     answer:
//       'Yes. Beyond websites, we build business-specific applications, dashboards, client portals, and automation systems designed around how your organization actually works.',
//   },
//   {
//     question: 'How do we start a project?',
//     answer:
//       'Send us an enquiry through the contact form below. We respond promptly, schedule a discovery conversation, and follow up with a clear proposal, scope, and timeline for your approval.',
//   },
//   {
//     question: 'Can I request a website demonstration?',
//     answer:
//       'Yes. For suitable projects we can prepare a demonstration of the proposed design direction or a working preview at an agreed milestone, so you can see and shape the result before launch.',
//   },
// ];

// export function FAQ() {
//   const [openIndex, setOpenIndex] = useState<number | null>(null);
//   const reduce = useReducedMotion();

//   return (
//     <section id="faq" className="relative bg-black py-28 lg:py-36">
//       <div className="mx-auto max-w-4xl px-6 lg:px-10">
//         <SectionHeading
//           eyebrow="FAQ"
//           title={
//             <>
//               Questions, <span className="sheen-text">Answered</span>
//             </>
//           }
//           align="center"
//         />

//         <div className="mt-16 border-t border-white/10">
//           {faqs.map((faq, i) => {
//             const open = openIndex === i;
//             return (
//               <Reveal key={faq.question} delay={Math.min(i * 0.03, 0.15)}>
//                 <div className="border-b border-white/10">
//                   <button
//                     type="button"
//                     onClick={() => setOpenIndex(open ? null : i)}
//                     aria-expanded={open}
//                     className="group flex w-full items-center justify-between gap-6 py-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
//                   >
//                     <span className="text-base font-medium text-white transition-opacity group-hover:opacity-70 sm:text-lg">
//                       {faq.question}
//                     </span>
//                     <motion.span
//                       animate={{ rotate: open ? 45 : 0 }}
//                       transition={{ duration: 0.3 }}
//                       className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-white"
//                     >
//                       <Plus className="h-3.5 w-3.5" />
//                     </motion.span>
//                   </button>
//                   <AnimatePresence initial={false}>
//                     {open && (
//                       <motion.div
//                         initial={reduce ? undefined : { height: 0, opacity: 0 }}
//                         animate={{ height: 'auto', opacity: 1 }}
//                         exit={reduce ? undefined : { height: 0, opacity: 0 }}
//                         transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
//                         className="overflow-hidden"
//                       >
//                         <p className="max-w-2xl pb-6 leading-relaxed text-soft">{faq.answer}</p>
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
import { Plus } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/Reveal";

const faqs = [
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. Axizon is an India-based agency serving clients worldwide. We work across time zones with clear, scheduled communication so distance never affects the quality or pace of your project.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "Every project is scoped individually based on size, features, and complexity. After a short discovery conversation we provide a clear, itemized quote — no hidden costs, no surprises. Our overhead structure lets us stay competitive without cutting quality.",
  },
  {
    question: "How long does website development take?",
    answer:
      "A focused marketing website typically takes a few weeks from kickoff to launch. Larger e-commerce builds, web applications, or custom software take longer depending on scope. We agree on a realistic timeline together before any work begins.",
  },
  {
    question: "Will I own my website after completion?",
    answer:
      "Yes. Once the project is complete and settled, you receive full ownership of the final product, including code and content, as agreed in the project terms.",
  },
  {
    question: "Do you provide website maintenance?",
    answer:
      "Yes. We offer ongoing maintenance covering updates, security, performance improvements, and content changes, with flexible arrangements depending on how frequently your site evolves.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Absolutely. We evaluate your current site, keep what is working, and rebuild the rest into a modern, fast, high-performing experience — with careful attention to preserving your search rankings and existing content.",
  },
  {
    question: "Do you offer custom software development?",
    answer:
      "Yes. Beyond websites, we build business-specific applications, dashboards, client portals, and automation systems designed around how your organization actually works.",
  },
  {
    question: "How do we start a project?",
    answer:
      "Send us an enquiry through the contact form below. We respond promptly, schedule a discovery conversation, and follow up with a clear proposal, scope, and timeline for your approval.",
  },
  {
    question: "Can I request a website demonstration?",
    answer:
      "Yes. For suitable projects we can prepare a demonstration of the proposed design direction or a working preview at an agreed milestone, so you can see and shape the result before launch.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <section
      id="faq"
      className="relative border-t border-white/[0.06] bg-obsidian"
    >
      <div className="site-frame mx-auto max-w-6xl px-6 py-28 lg:px-10 lg:py-36">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Questions,{" "}
                <span className="italic text-[#d8b4fe]">Answered</span>
              </>
            }
            align="center"
          />

          <div className="mt-16 border-t border-white/10">
            {faqs.map((faq, i) => {
              const open = openIndex === i;
              return (
                <Reveal key={faq.question} delay={Math.min(i * 0.03, 0.15)}>
                  <div className="border-b border-white/10">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(open ? null : i)}
                      aria-expanded={open}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violetBright"
                    >
                      <span
                        className={`text-base font-medium transition-colors sm:text-lg ${
                          open
                            ? "text-[#d8b4fe]"
                            : "text-white group-hover:text-white/80"
                        }`}
                      >
                        {faq.question}
                      </span>
                      <motion.span
                        animate={{ rotate: open ? 45 : 0 }}
                        transition={{ duration: 0.3 }}
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          open
                            ? "border-violetBright bg-violetGlow/20 text-white shadow-[0_0_16px_rgba(168,85,247,0.4)]"
                            : "border-white/20 text-white/75"
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={
                            reduce ? undefined : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reduce ? undefined : { height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.21, 0.47, 0.32, 0.98],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-6 text-sm leading-relaxed text-soft sm:text-base">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
