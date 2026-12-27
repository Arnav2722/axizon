// import { useEffect, useState } from 'react';
// import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
// import { Menu, X, ArrowUpRight } from 'lucide-react';

// const links = [
//   { label: 'Home', href: '#home' },
//   { label: 'Services', href: '#services' },
//   { label: 'Portfolio', href: '#portfolio' },
//   { label: 'About', href: '#about' },
//   { label: 'Contact', href: '#contact' },
// ];

// export function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [open, setOpen] = useState(false);
//   const reduce = useReducedMotion();

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 24);
//     onScroll();
//     window.addEventListener('scroll', onScroll, { passive: true });
//     return () => window.removeEventListener('scroll', onScroll);
//   }, []);

//   useEffect(() => {
//     document.body.style.overflow = open ? 'hidden' : '';
//     return () => {
//       document.body.style.overflow = '';
//     };
//   }, [open]);

//   return (
//     <header
//       className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
//         scrolled ? 'border-b border-white/10 bg-black/80 backdrop-blur-xl' : 'bg-transparent'
//       }`}
//     >
//       <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10" aria-label="Main">
//         <a href="#home" className="group flex items-baseline gap-2">
//           <span className="font-display text-xl font-bold tracking-[0.22em] text-white transition-all duration-300 group-hover:tracking-[0.3em]">
//             AXIZON
//           </span>
//           <span aria-hidden="true" className="hidden h-1.5 w-1.5 animate-pulse-glow rounded-full bg-white sm:block" />
//         </a>

//         <div className="hidden items-center gap-9 lg:flex">
//           {links.map((link) => (
//             <a
//               key={link.label}
//               href={link.href}
//               className="text-sm font-medium text-white/70 transition-colors hover:text-white"
//             >
//               {link.label}
//             </a>
//           ))}
//           <a
//             href="#contact"
//             className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.35)]"
//           >
//             <span
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
//             />
//             <span className="relative">Start a Project</span>
//             <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//           </a>
//         </div>

//         <button
//           type="button"
//           onClick={() => setOpen(!open)}
//           className="rounded-md p-2 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white lg:hidden"
//           aria-label={open ? 'Close menu' : 'Open menu'}
//           aria-expanded={open}
//         >
//           {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//         </button>
//       </nav>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={reduce ? undefined : { opacity: 0, y: -12 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={reduce ? undefined : { opacity: 0, y: -12 }}
//             transition={{ duration: 0.25 }}
//             className="border-t border-white/10 bg-black/95 backdrop-blur-xl lg:hidden"
//           >
//             <div className="flex flex-col gap-1 px-6 py-6">
//               {links.map((link) => (
//                 <a
//                   key={link.label}
//                   href={link.href}
//                   onClick={() => setOpen(false)}
//                   className="rounded-lg px-3 py-3 font-display text-2xl font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-white"
//                 >
//                   {link.label}
//                 </a>
//               ))}
//               <a
//                 href="#contact"
//                 onClick={() => setOpen(false)}
//                 className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold text-black"
//               >
//                 Start a Project
//                 <ArrowUpRight className="h-4 w-4" />
//               </a>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }


import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, PhoneCall, X } from "lucide-react";
import { IMAGES } from "@/lib/images";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-5">
      <nav
        aria-label="Main"
        className={`flex w-full max-w-xl items-center justify-between rounded-full border px-2.5 py-2 transition-all duration-500 ${
          scrolled
            ? "border-white/15 bg-obsidian/80 shadow-[0_8px_32px_rgba(0,0,0,0.65)] backdrop-blur-xl"
            : "border-white/15 bg-white/[0.04] backdrop-blur-md"
        }`}
      >
        <a
          href="#home"
          className="flex items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-violetBright"
          aria-label="Axizon Home"
        >
          <img
            src={IMAGES.avatarMain}
            alt="Axizon"
            className="h-9 w-9 rounded-full border border-white/20 object-cover"
          />
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-white sm:hidden">
            Axizon
          </span>
        </a>

        <div className="hidden items-center gap-7 sm:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/75 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            aria-label="Book a free call"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white transition-all duration-300 hover:border-violetBright/70 hover:bg-violetGlow/30 hover:shadow-[0_0_20px_rgba(168,85,247,0.45)]"
          >
            <PhoneCall className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violetBright sm:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-40 rounded-2xl border border-white/15 bg-obsidian/95 p-4 shadow-2xl backdrop-blur-xl sm:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-center text-xs font-medium uppercase tracking-[0.16em] text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-violet-glow mt-2 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white"
              >
                Book a Free Call
                <PhoneCall className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
