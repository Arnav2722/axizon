// const serviceLinks = [
//   { label: 'Website Development', href: '#services' },
//   { label: 'UI/UX Design', href: '#services' },
//   { label: 'E-commerce Development', href: '#services' },
//   { label: 'Custom Software', href: '#services' },
//   { label: 'AI & Machine Learning', href: '#services' },
// ];

// const companyLinks = [
//   { label: 'Home', href: '#home' },
//   { label: 'Portfolio', href: '#portfolio' },
//   { label: 'About', href: '#about' },
//   { label: 'FAQ', href: '#faq' },
//   { label: 'Contact', href: '#contact' },
// ];

// export function Footer() {
//   return (
//     <footer className="border-t border-white/10 bg-black">
//       <div className="mx-auto max-w-7xl px-6 pb-10 pt-20 lg:px-10">
//         <div className="grid gap-14 lg:grid-cols-12">
//           <div className="lg:col-span-5">
//             <a href="#home" className="font-display text-2xl font-bold tracking-[0.18em] text-white">
//               AXIZON
//             </a>
//             <p className="mt-6 max-w-sm text-sm leading-relaxed text-soft">
//               Independent digital solutions agency building premium websites, digital products, and custom software
//               for businesses worldwide.
//             </p>
//             <p className="mt-8 font-display text-sm font-semibold uppercase tracking-[0.25em] text-white/90">
//               Exceptional Digital. Intelligent Pricing.
//             </p>
//           </div>

//           <div className="lg:col-span-2">
//             <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">Services</h3>
//             <ul className="mt-5 space-y-3">
//               {serviceLinks.map((link) => (
//                 <li key={link.label}>
//                   <a href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
//                     {link.label}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div className="lg:col-span-2">
//             <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">Company</h3>
//             <ul className="mt-5 space-y-3">
//               {companyLinks.map((link) => (
//                 <li key={link.label}>
//                   <a href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
//                     {link.label}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div className="lg:col-span-3">
//             <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">Contact</h3>
//             <ul className="mt-5 space-y-3 text-sm text-white/70">
//               <li>
//                 <a href="mailto:hello@axizon.agency" className="transition-colors hover:text-white">
//                   hello@axizon.agency
//                 </a>
//               </li>
//               <li>
//                 <a href="#contact" className="transition-colors hover:text-white">
//                   Start a Project
//                 </a>
//               </li>
//             </ul>
//             <p className="mt-6 text-xs leading-relaxed text-white/40">
//               India-based, serving clients globally across time zones.
//             </p>
//           </div>
//         </div>

//         <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
//           <p className="text-xs text-white/40">© {new Date().getFullYear()} Axizon. All rights reserved.</p>
//           <div className="flex items-center gap-6">
//             <a href="#" className="text-xs text-white/40 transition-colors hover:text-white">
//               Privacy Policy
//             </a>
//             <a href="#" className="text-xs text-white/40 transition-colors hover:text-white">
//               Terms of Service
//             </a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }


const serviceLinks = [
  { label: "Website Development", href: "#services" },
  { label: "UI/UX Design", href: "#services" },
  { label: "E-commerce Development", href: "#services" },
  { label: "Custom Software", href: "#services" },
  { label: "AI & Machine Learning", href: "#services" },
];

const companyLinks = [
  { label: "Home", href: "#home" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-obsidian">
      <div className="site-frame mx-auto max-w-6xl px-6 pb-10 pt-20 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#home"
              className="font-serif-display text-3xl tracking-wide text-white"
            >
              Axizon
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Independent digital solutions agency building premium websites,
              digital products, and custom software for businesses worldwide.
            </p>
            <p className="font-script-eyebrow mt-6 text-2xl text-violetBright">
              Exceptional Digital. Intelligent Pricing.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/45">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-soft transition-colors hover:text-violetBright"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/45">
              Company
            </h3>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-soft transition-colors hover:text-violetBright"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/45">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-soft">
              <li>
                <a
                  href="mailto:hello@axizon.agency"
                  className="transition-colors hover:text-violetBright"
                >
                  hello@axizon.agency
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-violetBright"
                >
                  Book a Free Call
                </a>
              </li>
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-muted">
              India-based, serving clients globally across time zones.
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Axizon. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-muted transition-colors hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-muted transition-colors hover:text-white"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
