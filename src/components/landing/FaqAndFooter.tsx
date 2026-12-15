"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { Logo } from "./Navbar";

interface Faq {
  q: string;
  a: string;
}

const FAQS: Faq[] = [
  {
    q: "How long does a typical project take?",
    a: "A landing page ships in 1–2 weeks, a full website in 3–5 weeks. You'll get a fixed timeline with milestones before we start — and we hit them.",
  },
  {
    q: "How much does it cost?",
    a: "Projects start from a fixed quote after a free discovery call. No hourly surprises: you approve the price up front, and it's the price you pay.",
  },
  {
    q: "Do you work with our existing brand?",
    a: "Yes. We can extend your current identity into a full design system, or rebuild it if it's holding you back. Either way, everything stays consistent.",
  },
  {
    q: "What do you need from us to start?",
    a: "One 30-minute brief call and access to your analytics/store admin. We handle design, copy structure, build and launch tracking from there.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Every launch includes 30 days of fixes and monitoring. After that, optional care plans cover updates, backups and monthly conversion reports.",
  },
];

const inputClass =
  "h-12 w-full rounded-xl border border-[#E5E7EB] bg-white px-4 text-[15px] font-medium text-coal outline-none transition-colors placeholder:text-coal/35 focus:border-electric";

function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E5E7EB] rounded-2xl border border-[#E5E7EB] bg-white">
      {FAQS.map((faq, idx) => {
        const open = openIndex === idx;
        return (
          <div key={faq.q}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`landing-faq-${idx}`}
              onClick={() => setOpenIndex(open ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6"
            >
              <span className={`text-[15px] font-semibold sm:text-base ${open ? "text-electric" : "text-coal"}`}>{faq.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 transition-transform duration-300 ${open ? "rotate-180 text-electric" : "text-coal/50"}`}
                aria-hidden="true"
              />
            </button>
            <div
              id={`landing-faq-${idx}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-[15px] leading-7 text-coal/65 sm:px-6">{faq.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function InquiryCard() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="contact" className="rounded-2xl border border-[#E5E7EB] bg-mist p-6 sm:p-7">
      <h3 className="text-xl font-bold tracking-tight text-coal">Start your project</h3>
      <p className="mt-1.5 text-sm leading-6 text-coal/60">
        Tell us a little — we reply within one business day with next steps and a ballpark quote.
      </p>

      {submitted ? (
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-electric/25 bg-white p-4" role="status">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-electric">
            <Check className="h-5 w-5 text-white" aria-hidden="true" />
          </span>
          <span>
            <span className="block font-semibold text-coal">Thanks — we got it.</span>
            <span className="block text-sm text-coal/60">We&apos;ll be in touch within one business day.</span>
          </span>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 space-y-3.5">
          <div>
            <label htmlFor="landing-name" className="mb-1.5 block text-sm font-semibold text-coal">
              Name
            </label>
            <input id="landing-name" name="name" type="text" required placeholder="Your name" className={inputClass} autoComplete="name" />
          </div>
          <div>
            <label htmlFor="landing-contact" className="mb-1.5 block text-sm font-semibold text-coal">
              Email / Phone
            </label>
            <input
              id="landing-contact"
              name="contact"
              type="text"
              required
              placeholder="you@company.com or +880…"
              className={inputClass}
              autoComplete="email"
            />
          </div>
          <div>
            <label htmlFor="landing-type" className="mb-1.5 block text-sm font-semibold text-coal">
              Project Type
            </label>
            <select id="landing-type" name="projectType" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                Select a project type
              </option>
              <option>Website design & development</option>
              <option>eCommerce store</option>
              <option>Performance marketing</option>
              <option>Brand & UI/UX system</option>
              <option>Conversion optimization</option>
              <option>Something else</option>
            </select>
          </div>
          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-electric px-6 py-3 text-base font-semibold text-white shadow-[0_12px_28px_rgba(124,0,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-electric-hover"
          >
            Get a Free Quote
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <p className="text-center text-xs text-coal/45">No spam, no obligation. NDA available on request.</p>
        </form>
      )}
    </div>
  );
}

const FOOTER_LINKS: { label: string; href: string }[] = [
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Start Project", href: "#contact" },
];

export function FaqAndFooter() {
  return (
    <>
      <section id="faq" className="bg-white py-16 md:py-24">
        <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div>
            <p className="text-sm font-bold tracking-[0.14em] text-electric uppercase">FAQ</p>
            <h2 className="mt-2 text-[32px] leading-[1.15] font-bold tracking-tight text-coal sm:text-[42px]">
              Questions, <span className="text-electric">answered</span>
            </h2>
            <div className="mt-8 max-w-[640px]">
              <FaqAccordion />
            </div>
          </div>
          <InquiryCard />
        </div>
      </section>

      <footer className="bg-coal text-white">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div>
              <Logo dark />
              <p className="mt-4 max-w-[320px] text-sm leading-6 text-white/60">
                A design & growth studio building websites that turn clicks into customers.
              </p>
            </div>
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <a key={link.href + link.label} href={link.href} className="text-sm font-medium text-white/70 transition-colors hover:text-white">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-[13px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 cliqsan. All rights reserved.</p>
            <p>Built with clean code — 98/100 PageSpeed, always.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
