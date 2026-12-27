// import { useState, type FormEvent } from 'react';
// import { getSupabase } from '@/lib/supabase';
// import { Reveal, SectionHeading } from '@/components/Reveal';
// import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';

// const serviceOptions = [
//   'Website Development',
//   'UI/UX Design',
//   'E-commerce Development',
//   'Custom Software Development',
//   'AI & Machine Learning Solutions',
//   'Website Redesign',
//   'Website Maintenance',
// ];

// const budgetOptions = [
//   'Under $1,000',
//   '$1,000 – $3,000',
//   '$3,000 – $10,000',
//   '$10,000+',
//   'Not sure yet',
// ];

// interface FormState {
//   fullName: string;
//   businessName: string;
//   email: string;
//   country: string;
//   serviceRequired: string;
//   estimatedBudget: string;
//   projectDescription: string;
// }

// const emptyForm: FormState = {
//   fullName: '',
//   businessName: '',
//   email: '',
//   country: '',
//   serviceRequired: '',
//   estimatedBudget: '',
//   projectDescription: '',
// };

// type Status = 'idle' | 'submitting' | 'success' | 'error';

// const inputClasses =
//   'w-full rounded-lg border border-white/15 bg-transparent px-4 py-3.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-white focus:outline-none';

// const labelClasses = 'mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-white/50';

// function validate(form: FormState): Partial<Record<keyof FormState, string>> {
//   const errors: Partial<Record<keyof FormState, string>> = {};
//   if (form.fullName.trim().length < 2) errors.fullName = 'Please enter your full name.';
//   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Please enter a valid email address.';
//   if (form.country.trim().length < 2) errors.country = 'Please enter your country.';
//   if (!form.serviceRequired) errors.serviceRequired = 'Please select a service.';
//   if (form.projectDescription.trim().length < 20)
//     errors.projectDescription = 'Please describe your project in at least 20 characters.';
//   return errors;
// }

// export function Contact() {
//   const [form, setForm] = useState<FormState>(emptyForm);
//   const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
//   const [status, setStatus] = useState<Status>('idle');
//   const [honeypot, setHoneypot] = useState('');
//   const [openedAt] = useState(() => Date.now());

//   const update = (key: keyof FormState) => (value: string) => {
//     setForm((f) => ({ ...f, [key]: value }));
//     if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
//   };

//   const handleSubmit = async (e: FormEvent) => {
//     e.preventDefault();
//     // Spam protection: hidden honeypot + minimum fill time
//     if (honeypot !== '' || Date.now() - openedAt < 3000) return;

//     const nextErrors = validate(form);
//     setErrors(nextErrors);
//     if (Object.keys(nextErrors).some((k) => nextErrors[k as keyof FormState])) return;

//     const supabase = getSupabase();
//     if (!supabase) {
//       setStatus('error');
//       return;
//     }

//     setStatus('submitting');
//     const { error } = await supabase.from('project_enquiries').insert({
//       full_name: form.fullName.trim(),
//       business_name: form.businessName.trim() || null,
//       email: form.email.trim(),
//       country: form.country.trim(),
//       service_required: form.serviceRequired,
//       estimated_budget: form.estimatedBudget || null,
//       project_description: form.projectDescription.trim(),
//     });

//     if (error) {
//       setStatus('error');
//       return;
//     }
//     setStatus('success');
//     setForm(emptyForm);
//   };

//   return (
//     <section id="contact" className="relative bg-black py-28 lg:py-36">
//       <div className="mx-auto max-w-7xl px-6 lg:px-10">
//         <div className="grid gap-16 lg:grid-cols-12">
//           <div className="lg:col-span-5">
//             <SectionHeading
//               eyebrow="Contact"
//               title={
//                 <>
//                   Start the
//                   <br />
//                   <span className="text-white/50">Conversation.</span>
//                 </>
//               }
//               description="Tell us about your project and we'll respond with a clear, honest plan — scope, timeline, and pricing. No obligation, no pressure."
//             />
//             <Reveal delay={0.2}>
//               <div className="mt-12 space-y-6 text-sm">
//                 <div>
//                   <p className={labelClasses}>Email</p>
//                   <a
//                     href="mailto:hello@axizon.agency"
//                     className="text-base text-white underline-offset-4 transition-colors hover:text-white/70 hover:underline"
//                   >
//                     hello@axizon.agency
//                   </a>
//                 </div>
//                 <div>
//                   <p className={labelClasses}>Response Time</p>
//                   <p className="text-base text-soft">Within one business day, across time zones.</p>
//                 </div>
//               </div>
//             </Reveal>
//           </div>

//           <div className="lg:col-span-7">
//             <Reveal delay={0.1}>
//               {status === 'success' ? (
//                 <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-white/15 p-10 text-center">
//                   <CheckCircle2 className="h-12 w-12 text-white" strokeWidth={1.5} />
//                   <h3 className="mt-6 font-display text-3xl font-semibold text-white">Enquiry Received.</h3>
//                   <p className="mt-4 max-w-md leading-relaxed text-soft">
//                     Thank you for reaching out. We&apos;ll review your project details and get back to you within one
//                     business day.
//                   </p>
//                   <button
//                     type="button"
//                     onClick={() => setStatus('idle')}
//                     className="mt-8 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/5"
//                   >
//                     Send Another Enquiry
//                   </button>
//                 </div>
//               ) : (
//                 <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-white/10 p-8 sm:p-10">
//                   <div className="grid gap-6 sm:grid-cols-2">
//                     <div>
//                       <label htmlFor="fullName" className={labelClasses}>
//                         Full Name *
//                       </label>
//                       <input
//                         id="fullName"
//                         type="text"
//                         autoComplete="name"
//                         className={inputClasses}
//                         value={form.fullName}
//                         onChange={(e) => update('fullName')(e.target.value)}
//                         aria-invalid={!!errors.fullName}
//                       />
//                       {errors.fullName && <p className="mt-2 text-xs text-white/70">{errors.fullName}</p>}
//                     </div>
//                     <div>
//                       <label htmlFor="businessName" className={labelClasses}>
//                         Business Name
//                       </label>
//                       <input
//                         id="businessName"
//                         type="text"
//                         autoComplete="organization"
//                         className={inputClasses}
//                         value={form.businessName}
//                         onChange={(e) => update('businessName')(e.target.value)}
//                       />
//                     </div>
//                     <div>
//                       <label htmlFor="email" className={labelClasses}>
//                         Email Address *
//                       </label>
//                       <input
//                         id="email"
//                         type="email"
//                         autoComplete="email"
//                         className={inputClasses}
//                         value={form.email}
//                         onChange={(e) => update('email')(e.target.value)}
//                         aria-invalid={!!errors.email}
//                       />
//                       {errors.email && <p className="mt-2 text-xs text-white/70">{errors.email}</p>}
//                     </div>
//                     <div>
//                       <label htmlFor="country" className={labelClasses}>
//                         Country *
//                       </label>
//                       <input
//                         id="country"
//                         type="text"
//                         autoComplete="country-name"
//                         className={inputClasses}
//                         value={form.country}
//                         onChange={(e) => update('country')(e.target.value)}
//                         aria-invalid={!!errors.country}
//                       />
//                       {errors.country && <p className="mt-2 text-xs text-white/70">{errors.country}</p>}
//                     </div>
//                     <div>
//                       <label htmlFor="serviceRequired" className={labelClasses}>
//                         Service Required *
//                       </label>
//                       <select
//                         id="serviceRequired"
//                         className={`${inputClasses} appearance-none bg-black ${form.serviceRequired ? '' : 'text-white/35'}`}
//                         value={form.serviceRequired}
//                         onChange={(e) => update('serviceRequired')(e.target.value)}
//                         aria-invalid={!!errors.serviceRequired}
//                       >
//                         <option value="" disabled>
//                           Select a service
//                         </option>
//                         {serviceOptions.map((s) => (
//                           <option key={s} value={s} className="bg-black text-white">
//                             {s}
//                           </option>
//                         ))}
//                       </select>
//                       {errors.serviceRequired && (
//                         <p className="mt-2 text-xs text-white/70">{errors.serviceRequired}</p>
//                       )}
//                     </div>
//                     <div>
//                       <label htmlFor="estimatedBudget" className={labelClasses}>
//                         Estimated Budget
//                       </label>
//                       <select
//                         id="estimatedBudget"
//                         className={`${inputClasses} appearance-none bg-black ${form.estimatedBudget ? '' : 'text-white/35'}`}
//                         value={form.estimatedBudget}
//                         onChange={(e) => update('estimatedBudget')(e.target.value)}
//                       >
//                         <option value="" disabled>
//                           Select a range
//                         </option>
//                         {budgetOptions.map((b) => (
//                           <option key={b} value={b} className="bg-black text-white">
//                             {b}
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                   </div>

//                   <div className="mt-6">
//                     <label htmlFor="projectDescription" className={labelClasses}>
//                       Project Description *
//                     </label>
//                     <textarea
//                       id="projectDescription"
//                       rows={5}
//                       className={`${inputClasses} resize-y`}
//                       placeholder="Tell us about your goals, audience, and what success looks like."
//                       value={form.projectDescription}
//                       onChange={(e) => update('projectDescription')(e.target.value)}
//                       aria-invalid={!!errors.projectDescription}
//                     />
//                     {errors.projectDescription && (
//                       <p className="mt-2 text-xs text-white/70">{errors.projectDescription}</p>
//                     )}
//                   </div>

//                   {/* Honeypot field — hidden from real users */}
//                   <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
//                     <label htmlFor="company_website">Website</label>
//                     <input
//                       id="company_website"
//                       type="text"
//                       tabIndex={-1}
//                       autoComplete="off"
//                       value={honeypot}
//                       onChange={(e) => setHoneypot(e.target.value)}
//                     />
//                   </div>

//                   {status === 'error' && (
//                     <div className="mt-6 flex items-start gap-3 rounded-lg border border-white/25 bg-white/5 p-4">
//                       <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-white" />
//                       <p className="text-sm leading-relaxed text-soft">
//                         Something went wrong while sending your enquiry. Please try again, or email us directly at{' '}
//                         <a href="mailto:hello@axizon.agency" className="text-white underline underline-offset-2">
//                           hello@axizon.agency
//                         </a>
//                         .
//                       </p>
//                     </div>
//                   )}

//                   <div className="mt-8">
//                     <button
//                       type="submit"
//                       disabled={status === 'submitting'}
//                       className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold tracking-wide text-black transition-all duration-300 hover:bg-white/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
//                     >
//                       {status === 'submitting' ? 'Sending…' : 'Send Project Enquiry'}
//                       {status !== 'submitting' && (
//                         <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//                       )}
//                     </button>
//                   </div>
//                 </form>
//               )}
//             </Reveal>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import { useState, type FormEvent } from "react";
import { AlertCircle, ArrowRightToLine, CheckCircle2 } from "lucide-react";
import { submitProjectEnquiry } from "@/lib/api";
import { Reveal, SectionHeading } from "@/components/Reveal";

const serviceOptions = [
  "Website Development",
  "UI/UX Design",
  "E-commerce Development",
  "Custom Software Development",
  "AI & Machine Learning Solutions",
  "Website Redesign",
  "Website Maintenance",
];

const budgetOptions = [
  "Under $1,000",
  "$1,000 – $3,000",
  "$3,000 – $10,000",
  "$10,000+",
  "Not sure yet",
];

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  country: string;
  serviceRequired: string;
  estimatedBudget: string;
  projectDescription: string;
}

const emptyForm: FormState = {
  fullName: "",
  businessName: "",
  email: "",
  country: "",
  serviceRequired: "",
  estimatedBudget: "",
  projectDescription: "",
};

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full rounded-xl border border-white/12 bg-obsidian/80 px-4 py-3.5 text-sm text-white placeholder:text-white/30 transition-colors focus:border-violetBright focus:outline-none focus:ring-1 focus:ring-violetBright/50";

const labelClasses =
  "mb-2 block font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-muted";

function validate(form: FormState): Partial<Record<keyof FormState, string>> {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (form.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (form.country.trim().length < 2) {
    errors.country = "Please enter your country.";
  }
  if (!form.serviceRequired) {
    errors.serviceRequired = "Please select a service.";
  }
  if (form.projectDescription.trim().length < 20) {
    errors.projectDescription =
      "Please describe your project in at least 20 characters.";
  }
  return errors;
}

export function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [honeypot, setHoneypot] = useState("");
  const [openedAt] = useState(() => Date.now());

  const update = (key: keyof FormState) => (value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot !== "" || Date.now() - openedAt < 3000) return;

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).some((k) => nextErrors[k as keyof FormState])) {
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      await submitProjectEnquiry({
        full_name: form.fullName.trim(),
        business_name: form.businessName.trim() || null,
        email: form.email.trim(),
        country: form.country.trim(),
        service_required: form.serviceRequired,
        estimated_budget: form.estimatedBudget || null,
        project_description: form.projectDescription.trim(),
      });
      setStatus("success");
      setForm(emptyForm);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong while sending your enquiry.",
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 h-[420px] w-[420px] rounded-full bg-violetGlow/12 blur-[130px]"
      />
      <div className="site-frame relative mx-auto max-w-6xl px-6 py-28 lg:px-10 lg:py-36">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact"
              title={
                <>
                  Start the{" "}
                  <span className="italic text-[#d8b4fe]">Conversation.</span>
                </>
              }
              description="Tell us about your project and we'll respond with a clear, honest plan — scope, timeline, and pricing. No obligation, no pressure."
            />
            <Reveal delay={0.2}>
              <div className="mt-12 space-y-6 text-sm">
                <div>
                  <p className={labelClasses}>Email</p>
                  <a
                    href="mailto:hello@axizon.agency"
                    className="text-base text-white underline-offset-4 transition-colors hover:text-violetBright hover:underline"
                  >
                    hello@axizon.agency
                  </a>
                </div>
                <div>
                  <p className={labelClasses}>Response Time</p>
                  <p className="text-base text-soft">
                    Within one business day, across time zones.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              {status === "success" ? (
                <div className="card-dark flex h-full min-h-[420px] flex-col items-center justify-center rounded-3xl border-violetBright/30 p-10 text-center shadow-[0_0_50px_rgba(139,44,245,0.18)]">
                  <CheckCircle2
                    className="h-12 w-12 text-violetBright"
                    strokeWidth={1.5}
                  />
                  <h3 className="font-serif-display mt-6 text-4xl text-white">
                    Enquiry Received.
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-soft">
                    Thank you for reaching out. We&apos;ll review your project
                    details and get back to you within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="btn-dark-pill mt-8 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="card-dark rounded-3xl p-8 sm:p-10"
                >
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className={labelClasses}>
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        autoComplete="name"
                        className={inputClasses}
                        value={form.fullName}
                        onChange={(e) => update("fullName")(e.target.value)}
                        aria-invalid={!!errors.fullName}
                      />
                      {errors.fullName && (
                        <p className="mt-2 text-xs text-[#d8b4fe]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="businessName" className={labelClasses}>
                        Business Name
                      </label>
                      <input
                        id="businessName"
                        type="text"
                        autoComplete="organization"
                        className={inputClasses}
                        value={form.businessName}
                        onChange={(e) => update("businessName")(e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClasses}>
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        className={inputClasses}
                        value={form.email}
                        onChange={(e) => update("email")(e.target.value)}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && (
                        <p className="mt-2 text-xs text-[#d8b4fe]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="country" className={labelClasses}>
                        Country *
                      </label>
                      <input
                        id="country"
                        type="text"
                        autoComplete="country-name"
                        className={inputClasses}
                        value={form.country}
                        onChange={(e) => update("country")(e.target.value)}
                        aria-invalid={!!errors.country}
                      />
                      {errors.country && (
                        <p className="mt-2 text-xs text-[#d8b4fe]">
                          {errors.country}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="serviceRequired" className={labelClasses}>
                        Service Required *
                      </label>
                      <select
                        id="serviceRequired"
                        className={`${inputClasses} appearance-none ${
                          form.serviceRequired ? "" : "text-white/35"
                        }`}
                        value={form.serviceRequired}
                        onChange={(e) =>
                          update("serviceRequired")(e.target.value)
                        }
                        aria-invalid={!!errors.serviceRequired}
                      >
                        <option value="" disabled className="bg-obsidian">
                          Select a service
                        </option>
                        {serviceOptions.map((s) => (
                          <option
                            key={s}
                            value={s}
                            className="bg-obsidian text-white"
                          >
                            {s}
                          </option>
                        ))}
                      </select>
                      {errors.serviceRequired && (
                        <p className="mt-2 text-xs text-[#d8b4fe]">
                          {errors.serviceRequired}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="estimatedBudget" className={labelClasses}>
                        Estimated Budget
                      </label>
                      <select
                        id="estimatedBudget"
                        className={`${inputClasses} appearance-none ${
                          form.estimatedBudget ? "" : "text-white/35"
                        }`}
                        value={form.estimatedBudget}
                        onChange={(e) =>
                          update("estimatedBudget")(e.target.value)
                        }
                      >
                        <option value="" disabled className="bg-obsidian">
                          Select a range
                        </option>
                        {budgetOptions.map((b) => (
                          <option
                            key={b}
                            value={b}
                            className="bg-obsidian text-white"
                          >
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-6">
                    <label
                      htmlFor="projectDescription"
                      className={labelClasses}
                    >
                      Project Description *
                    </label>
                    <textarea
                      id="projectDescription"
                      rows={5}
                      className={`${inputClasses} resize-y`}
                      placeholder="Tell us about your goals, audience, and what success looks like."
                      value={form.projectDescription}
                      onChange={(e) =>
                        update("projectDescription")(e.target.value)
                      }
                      aria-invalid={!!errors.projectDescription}
                    />
                    {errors.projectDescription && (
                      <p className="mt-2 text-xs text-[#d8b4fe]">
                        {errors.projectDescription}
                      </p>
                    )}
                  </div>

                  {/* Honeypot field — hidden from real users */}
                  <div
                    className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
                    aria-hidden="true"
                  >
                    <label htmlFor="company_website">Website</label>
                    <input
                      id="company_website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {status === "error" && (
                    <div className="mt-6 flex items-start gap-3 rounded-xl border border-violetBright/35 bg-violetGlow/10 p-4">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-violetBright" />
                      <p className="text-sm leading-relaxed text-soft">
                        {errorMessage ||
                          "Something went wrong while sending your enquiry."}{" "}
                        Please try again, or email us directly at{" "}
                        <a
                          href="mailto:hello@axizon.agency"
                          className="text-white underline underline-offset-2"
                        >
                          hello@axizon.agency
                        </a>
                        .
                      </p>
                    </div>
                  )}

                  <div className="mt-8">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="group inline-flex w-full items-center justify-center gap-1 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                    >
                      <span className="btn-violet-glow inline-flex items-center justify-center rounded-full px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-all duration-300">
                        {status === "submitting"
                          ? "Sending…"
                          : "Send Project Enquiry"}
                      </span>
                      {status !== "submitting" && (
                        <span className="btn-violet-glow inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-105">
                          <ArrowRightToLine className="h-4 w-4" />
                        </span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
