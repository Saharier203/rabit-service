import { ArrowRight, Award, FolderOpen, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const METRICS: { icon: LucideIcon; value: string; label: string }[] = [
  { icon: FolderOpen, value: "2000+", label: "Projects Delivered" },
  { icon: Award, value: "200+", label: "Brands Scaled" },
  { icon: Star, value: "4.8/5", label: "Average Rating" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white">
      {/* Soft violet glow */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full bg-electric-soft blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1200px] px-4 pt-16 pb-14 sm:px-6 md:pt-24 md:pb-20">
        <div className="mx-auto max-w-[860px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-electric/20 bg-electric-soft px-4 py-1.5 text-sm font-semibold text-electric">
            <span className="h-2 w-2 rounded-full bg-electric" aria-hidden="true" />
            Accepting new projects for 2026
          </span>

          <h1 className="mt-6 text-[40px] leading-[1.08] font-bold tracking-tight text-coal sm:text-6xl md:text-[68px]">
            We build websites that turn clicks into{" "}
            <span className="text-electric">customers</span>
          </h1>

          <p className="mx-auto mt-5 max-w-[640px] text-lg leading-8 text-coal/65">
            Web design, performance marketing and conversion optimization — one senior team,
            one goal: measurable growth for your brand.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-electric px-7 py-3 text-base font-semibold text-white shadow-[0_12px_28px_rgba(124,0,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-electric-hover sm:w-auto"
            >
              Get a Free Quote
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-coal/25 bg-white px-7 py-3 text-base font-semibold text-coal transition-all duration-300 hover:-translate-y-0.5 hover:border-electric hover:text-electric sm:w-auto"
            >
              View Work
            </a>
          </div>
        </div>

        {/* Trust strip */}
        <div className="mx-auto mt-14 grid max-w-[820px] grid-cols-1 gap-3 sm:grid-cols-3">
          {METRICS.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="flex items-center justify-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-5 py-4 shadow-[0_8px_24px_rgba(17,17,17,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-electric/40"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-electric-soft">
                  <Icon className="h-5 w-5 text-electric" aria-hidden="true" />
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-lg font-bold text-coal">{metric.value}</span>
                  <span className="block text-[13px] font-medium text-coal/55">{metric.label}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
