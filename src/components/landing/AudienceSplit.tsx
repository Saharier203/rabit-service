import { ArrowUpRight, Briefcase, Check, ShoppingBag } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Audience {
  icon: LucideIcon;
  title: string;
  tagline: string;
  bullets: string[];
  featured?: boolean;
}

const AUDIENCES: Audience[] = [
  {
    icon: ShoppingBag,
    title: "D2C & eCommerce",
    tagline: "Stores that sell while you sleep",
    bullets: [
      "High-converting product & PDP pages",
      "Cart recovery & checkout CRO",
      "Offer bundles that lift AOV",
      "Meta & Google shopping campaigns",
    ],
    featured: true,
  },
  {
    icon: Briefcase,
    title: "B2B Lead-Gen",
    tagline: "Pipeline, predictable and measurable",
    bullets: [
      "Lead magnets & landing pages that convert",
      "LinkedIn & search campaigns for decision-makers",
      "CRM-ready forms with instant notifications",
      "Content funnels that nurture to booked calls",
    ],
  },
];

export function AudienceSplit() {
  return (
    <section id="solutions" className="bg-mist py-16 md:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <p className="text-center text-sm font-bold tracking-[0.14em] text-electric uppercase">Who we help</p>
        <h2 className="mx-auto mt-2 max-w-[620px] text-center text-[32px] leading-[1.15] font-bold tracking-tight text-coal sm:text-[42px]">
          Pick your lane — <span className="text-electric">we know it</span>
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {AUDIENCES.map((audience) => {
            const Icon = audience.icon;
            return (
              <article
                key={audience.title}
                className={`flex flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                  audience.featured
                    ? "border-electric bg-white shadow-[0_24px_48px_rgba(124,0,255,0.12)]"
                    : "border-[#E5E7EB] bg-white shadow-[0_12px_32px_rgba(17,17,17,0.05)] hover:border-electric/40"
                }`}
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-electric-soft">
                  <Icon className="h-6 w-6 text-electric" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl font-bold tracking-tight text-coal">{audience.title}</h3>
                <p className="mt-1 text-[15px] font-medium text-coal/55">{audience.tagline}</p>

                <ul className="mt-6 flex-1 space-y-3">
                  {audience.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-[15px] leading-6 font-medium text-coal">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="group/link mt-8 inline-flex items-center gap-1.5 text-[15px] font-bold text-electric transition-colors hover:text-electric-hover"
                >
                  Ask on WhatsApp
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
