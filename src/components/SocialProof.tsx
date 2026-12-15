"use client";

import { BadgeCheck, Clock, ShieldCheck, Star, Tag } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import type { LocalizedText } from "@/types/booking";

const PARTNER_AREAS = ["Rampura", "Badda", "Mirpur", "Uttara", "Dhanmondi", "Gulshan"];

export function SocialProof() {
  const { locale, pick } = useI18n();

  const stats: { icon: typeof Clock; value: LocalizedText; label: LocalizedText }[] = [
    {
      icon: Clock,
      value: { bn: "২", en: "2" },
      label: { bn: "ঘণ্টায় পৌঁছানো", en: "Hours to Reach" },
    },
    {
      icon: ShieldCheck,
      value: { bn: "৭", en: "7" },
      label: { bn: "দিন ফ্রি রি-সার্ভিস", en: "Days Free Re-Service" },
    },
    {
      icon: BadgeCheck,
      value: { bn: "১০০%", en: "100%" },
      label: { bn: "যাচাইকৃত মিস্ত্রি", en: "Verified Technicians" },
    },
    {
      icon: Tag,
      value: { bn: "আগেই", en: "Upfront" },
      label: { bn: "দাম নিশ্চিত", en: "Price Confirmed" },
    },
  ];

  return (
    <section className="border-b border-[var(--border-light)] bg-white py-10 dark:bg-zinc-900" aria-label="Ratings and coverage">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        {/* Rating summary */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center">
          <span className="flex items-center gap-0.5" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
            ))}
          </span>
          <span className="font-display text-lg font-extrabold text-[var(--text-main)] dark:text-zinc-50">
            {locale === "bn" ? "৪.৯/৫" : "4.9/5"}
          </span>
          <span className="text-[15px] text-[var(--text-muted)]">
            {pick({
              bn: "ঢাকার গৃহস্থদের আস্থা (ডেমো রেটিং)",
              en: "trusted by Dhaka homeowners (demo rating)",
            })}
          </span>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label.en}
                className={`px-4 py-2 text-center sm:px-6 ${
                  i < stats.length - 1 ? "border-r border-[var(--border-light)]" : ""
                } ${i === 1 ? "border-r-0 lg:border-r" : ""} ${i === 2 ? "border-r border-[var(--border-light)]" : ""}`}
              >
                <Icon className="mx-auto h-6 w-6 text-[var(--accent-badge)]" aria-hidden="true" />
                <p className="font-display mt-2 text-2xl leading-6 font-extrabold text-[var(--text-main)] dark:text-zinc-50">
                  {pick(stat.value)}
                </p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{pick(stat.label)}</p>
              </div>
            );
          })}
        </div>

        {/* Area wordmarks */}
        <div className="mt-9">
          <p className="text-center text-xs font-bold tracking-[0.18em] text-[var(--text-muted)] uppercase">
            {pick({ bn: "যেসব এলাকায় সেবা দিচ্ছি", en: "Serving homes across" })}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
            {PARTNER_AREAS.map((area) => (
              <span
                key={area}
                className="font-display text-xl font-extrabold tracking-tight text-zinc-400 transition-colors hover:text-[var(--bg-hero)] dark:text-zinc-500"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
