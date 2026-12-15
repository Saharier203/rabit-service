import { Check, Code, Gauge, Lock, TrendingUp } from "lucide-react";
import type { ReactNode } from "react";

/* ---------- mini UI mockups (pure CSS/SVG, no images) ---------- */

function BrowserMockup() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_20px_44px_rgba(17,17,17,0.08)] transition-transform duration-300 group-hover:-translate-y-1">
      <div className="flex items-center gap-2 border-b border-[#E5E7EB] bg-mist px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        <span className="ml-2 inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-xs font-medium text-coal/60 ring-1 ring-[#E5E7EB]">
          <Lock className="h-3 w-3 text-electric" aria-hidden="true" /> yoursite.com
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-coal">
            <Gauge className="h-4 w-4 text-electric" aria-hidden="true" /> Speed Score
          </p>
          <span className="rounded-full bg-electric-soft px-2.5 py-1 text-xs font-bold text-electric">Excellent</span>
        </div>
        <p className="mt-3 text-5xl font-bold tracking-tight text-coal">
          98<span className="text-lg font-medium text-coal/45">/100</span>
        </p>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-electric-soft">
          <div className="h-full w-[98%] rounded-full bg-electric" />
        </div>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-coal px-3.5 py-2 font-mono text-xs font-medium text-white">
          <Code className="h-3.5 w-3.5 text-electric-soft" aria-hidden="true" />
          &lt;/&gt; clean, semantic code
        </div>
      </div>
    </div>
  );
}

function AnalyticsMockup() {
  const rows = [
    { label: "Reach", value: "120K", delta: "+38%" },
    { label: "Clicks", value: "8.4K", delta: "+24%" },
    { label: "Leads", value: "1.2K", delta: "+51%" },
  ];
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_20px_44px_rgba(17,17,17,0.08)] transition-transform duration-300 group-hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-coal">Last 30 days</p>
        <span className="inline-flex items-center gap-1 rounded-full bg-electric-soft px-2.5 py-1 text-xs font-bold text-electric">
          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" /> Growing
        </span>
      </div>
      <div className="mt-4 space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between rounded-xl bg-mist px-4 py-3">
            <span className="text-sm font-medium text-coal/60">{row.label}</span>
            <span className="flex items-center gap-2">
              <span className="text-base font-bold text-coal">{row.value}</span>
              <span className="rounded-full bg-white px-2 py-0.5 text-xs font-bold text-electric ring-1 ring-electric/20">{row.delta}</span>
            </span>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 280 56" className="mt-4 w-full" aria-hidden="true">
        <polyline points="0,48 45,40 90,43 135,30 180,33 225,18 280,6" fill="none" stroke="#7C00FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="280" cy="6" r="5" fill="#7C00FF" />
      </svg>
    </div>
  );
}

function BrandMockup() {
  const swatches = ["#7C00FF", "#6500D1", "#F4EBFF", "#111111", "#F8F9FA"];
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_20px_44px_rgba(17,17,17,0.08)] transition-transform duration-300 group-hover:-translate-y-1">
      <p className="text-sm font-semibold text-coal">Design system</p>
      <div className="mt-4 flex gap-2.5">
        {swatches.map((c) => (
          <span key={c} className="h-11 flex-1 rounded-xl ring-1 ring-[#E5E7EB]" style={{ background: c }} aria-label={c} />
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <span className="rounded-full bg-electric px-4 py-2 text-sm font-semibold text-white">Button</span>
        <span className="rounded-full border border-coal/25 px-4 py-2 text-sm font-semibold text-coal">Outline</span>
        <span className="rounded-full bg-coal px-4 py-2 text-sm font-semibold text-white">Dark</span>
      </div>
      <div className="mt-5 space-y-2.5">
        <div className="h-3.5 w-3/4 rounded-full bg-electric-soft" />
        <div className="h-3.5 w-1/2 rounded-full bg-mist ring-1 ring-[#E5E7EB]" />
        <div className="h-3.5 w-2/3 rounded-full bg-electric-soft" />
      </div>
    </div>
  );
}

function FunnelMockup() {
  const stages = [
    { label: "Visitors", value: "100%", width: "w-full", solid: true },
    { label: "Signups", value: "42%", width: "w-[62%]", solid: false },
    { label: "Customers", value: "18%", width: "w-[38%]", solid: false },
  ];
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_20px_44px_rgba(17,17,17,0.08)] transition-transform duration-300 group-hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-coal">Conversion funnel</p>
        <span className="rounded-full bg-electric px-2.5 py-1 text-xs font-bold text-white">+2.4× CVR</span>
      </div>
      <div className="mt-4 space-y-4">
        {stages.map((stage) => (
          <div key={stage.label}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="font-medium text-coal/60">{stage.label}</span>
              <span className="font-bold text-coal">{stage.value}</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-mist ring-1 ring-[#E5E7EB]">
              <div className={`h-full rounded-full ${stage.width} ${stage.solid ? "bg-coal" : "bg-electric"}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- section ---------- */

interface ServiceBlock {
  num: string;
  title: string;
  description: string;
  bullets: string[];
  mockup: ReactNode;
}

const SERVICES: ServiceBlock[] = [
  {
    num: "01",
    title: "Web Design & Development",
    description: "Fast, accessible websites engineered to load in under a second — no bloated themes, no page-builders.",
    bullets: ["Custom design, zero templates", "98+ PageSpeed on mobile & desktop", "SEO-ready semantic markup"],
    mockup: <BrowserMockup />,
  },
  {
    num: "02",
    title: "Performance Marketing",
    description: "Paid campaigns measured on revenue, not impressions. Weekly reports you can actually read.",
    bullets: ["Meta, Google & TikTok ads", "Creative testing sprints", "Transparent weekly reporting"],
    mockup: <AnalyticsMockup />,
  },
  {
    num: "03",
    title: "Brand & UI/UX Systems",
    description: "Identities and design systems your whole team can ship with — consistent at every touchpoint.",
    bullets: ["Logo & visual identity", "Reusable component libraries", "UI kits your devs will love"],
    mockup: <BrandMockup />,
  },
  {
    num: "04",
    title: "Conversion Optimization",
    description: "We find the leaks in your funnel and plug them — more sales from the traffic you already have.",
    bullets: ["A/B testing & heatmaps", "Landing page CRO", "Checkout & form optimization"],
    mockup: <FunnelMockup />,
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-16 md:py-24">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <p className="text-sm font-bold tracking-[0.14em] text-electric uppercase">What we do</p>
        <h2 className="mt-2 max-w-[640px] text-[32px] leading-[1.15] font-bold tracking-tight text-coal sm:text-[42px]">
          Services built to <span className="text-electric">grow revenue</span>
        </h2>

        <div className="mt-14 space-y-16 md:space-y-20">
          {SERVICES.map((service, i) => (
            <div key={service.num} className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <span className="text-6xl font-bold tracking-tight text-electric-soft" aria-hidden="true">
                  {service.num}
                </span>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-coal sm:text-[28px]">{service.title}</h3>
                <p className="mt-3 max-w-[520px] text-[17px] leading-7 text-coal/65">{service.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2.5 text-[15px] font-medium text-coal">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-electric-soft">
                        <Check className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>{service.mockup}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
