"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Crown } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { toBnDigits } from "@/lib/numerals";
import type { LocalizedText } from "@/types/booking";

type Plan = {
  name: LocalizedText;
  tagline: LocalizedText;
  monthly: number;
  yearlyPerMonth: number;
  features: LocalizedText[];
  popular?: boolean;
};

const PLANS: Plan[] = [
  {
    name: { bn: "এসেনশিয়াল", en: "Essential" },
    tagline: { bn: "ছোট ফ্ল্যাটের জন্য বেসিক কেয়ার", en: "Basic care for small flats" },
    monthly: 499,
    yearlyPerMonth: 349,
    features: [
      { bn: "প্রতি মাসে ১টি হোম চেকআপ ভিজিট", en: "1 home checkup visit per month" },
      { bn: "প্রায়োরিটি বুকিং", en: "Priority booking" },
      { bn: "৭ দিনের ফ্রি রি-সার্ভিস গ্যারান্টি", en: "7-day free re-service guarantee" },
      { bn: "ফোন ও হোয়াটসঅ্যাপ সাপোর্ট", en: "Phone & WhatsApp support" },
    ],
  },
  {
    name: { bn: "কমপ্লিট কেয়ার", en: "Complete Care" },
    tagline: { bn: "পরিবারের জন্য সম্পূর্ণ সুরক্ষা", en: "Complete protection for families" },
    monthly: 999,
    yearlyPerMonth: 699,
    popular: true,
    features: [
      { bn: "প্রতি মাসে ২টি চেকআপ ভিজিট", en: "2 checkup visits per month" },
      { bn: "সব সার্ভিসে প্রায়োরিটি স্লট", en: "Priority slots on all services" },
      { bn: "৭ দিনের ফ্রি রি-সার্ভিস গ্যারান্টি", en: "7-day free re-service guarantee" },
      { bn: "বার্ষিক ডিপ ক্লিনিংয়ে ছাড়", en: "Discount on annual deep cleaning" },
      { bn: "এক্সপ্রেস ইমার্জেন্সি সাপোর্ট", en: "Express emergency support" },
    ],
  },
  {
    name: { bn: "প্রিমিয়াম", en: "Premium" },
    tagline: { bn: "বড় বাসা ও অফিসের জন্য", en: "For large homes & offices" },
    monthly: 1999,
    yearlyPerMonth: 1399,
    features: [
      { bn: "প্রতি সপ্তাহে চেকআপ ভিজিট", en: "Weekly checkup visits" },
      { bn: "ডেডিকেটেড সাপোর্ট লাইন", en: "Dedicated support line" },
      { bn: "৭ দিনের ফ্রি রি-সার্ভিস গ্যারান্টি", en: "7-day free re-service guarantee" },
      { bn: "সব সার্ভিসে সর্বোচ্চ প্রায়োরিটি", en: "Top priority on every service" },
      { bn: "কুইক ক্লিনিং ও মেইনটেন্যান্স অন্তর্ভুক্ত", en: "Quick cleaning & maintenance included" },
    ],
  },
];

export function Pricing() {
  const { locale, pick } = useI18n();
  const [yearly, setYearly] = useState(false);
  const fmtPrice = (n: number) => {
    const s = n.toLocaleString("en-US");
    return locale === "bn" ? toBnDigits(s) : s;
  };

  return (
    <section className="bg-[var(--bg-tint)] py-16 md:py-24 dark:bg-white/5" aria-label="Pricing plans">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <div className="text-center">
          <p className="text-[17px] font-bold tracking-[0.04em] text-[var(--accent-badge)]">
            {pick({ bn: "কেয়ার প্ল্যান", en: "Care Plans" })}
          </p>
          <h2 className="font-display mt-1 text-[32px] leading-[38px] font-extrabold text-[var(--text-main)] sm:text-[40px] sm:leading-[45px] dark:text-zinc-50">
            {pick({ bn: "সহজ ও স্বচ্ছ দাম", en: "Simple, Transparent Pricing" })}
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-lg leading-[30px] text-[var(--text-muted)]">
            {pick({
              bn: "নিয়মিত কেয়ার প্ল্যানে ঘরের ছোট সমস্যা বড় হওয়ার আগেই সারিয়ে ফেলুন।",
              en: "With a regular care plan, fix small home issues before they become big ones.",
            })}
          </p>

          {/* Billing toggle */}
          <div className="mt-8 inline-flex items-center rounded-full border border-[var(--border-light)] bg-white p-1 shadow-sm dark:bg-zinc-900">
            <button
              type="button"
              aria-pressed={!yearly}
              onClick={() => setYearly(false)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                !yearly ? "bg-[var(--bg-hero)] text-white shadow" : "text-[var(--text-main)] hover:bg-[var(--bg-tint)] dark:text-zinc-100"
              }`}
            >
              {pick({ bn: "মাসিক", en: "Monthly" })}
            </button>
            <button
              type="button"
              aria-pressed={yearly}
              onClick={() => setYearly(true)}
              className={`inline-flex items-center rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                yearly ? "bg-[var(--bg-hero)] text-white shadow" : "text-[var(--text-main)] hover:bg-[var(--bg-tint)] dark:text-zinc-100"
              }`}
            >
              {pick({ bn: "বার্ষিক", en: "Yearly" })}
              <span className="ml-2 rounded-full bg-[var(--accent-cta)] px-2 py-0.5 text-[11px] font-extrabold text-white">
                -30%
              </span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const price = yearly ? plan.yearlyPerMonth : plan.monthly;
            const popular = plan.popular;
            return (
              <article
                key={plan.name.en}
                className={`relative flex flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 ${
                  popular
                    ? "border-2 border-[var(--accent-cta)] bg-[var(--bg-dark)] text-white shadow-[0_28px_56px_rgba(36,20,94,0.35)] lg:-my-3 lg:py-10"
                    : "border border-[var(--border-light)] bg-white shadow-sm hover:border-[var(--accent-badge)]/50 hover:shadow-[0_20px_40px_rgba(36,20,94,0.10)] dark:bg-zinc-900"
                }`}
              >
                {popular && (
                  <span className="absolute -top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[var(--accent-badge)] px-4 py-1.5 text-sm font-extrabold whitespace-nowrap text-white shadow-lg">
                    <Crown className="h-4 w-4" aria-hidden="true" />
                    {pick({ bn: "সবচেয়ে জনপ্রিয়", en: "Most Popular" })}
                  </span>
                )}

                <h3 className={`font-display text-xl font-extrabold ${popular ? "text-white" : "text-[var(--text-main)] dark:text-zinc-50"}`}>
                  {pick(plan.name)}
                </h3>
                <p className={`mt-1 text-sm ${popular ? "text-white/70" : "text-[var(--text-muted)]"}`}>{pick(plan.tagline)}</p>

                <p className="mt-6 flex items-baseline gap-1.5">
                  <span className={`text-lg font-bold ${popular ? "text-emerald-300" : "text-[var(--text-muted)]"}`}>৳</span>
                  <span className={`font-display text-5xl font-extrabold tracking-tight ${popular ? "text-white" : "text-[var(--text-main)] dark:text-zinc-50"}`}>
                    {fmtPrice(price)}
                  </span>
                  <span className={`text-sm font-semibold ${popular ? "text-white/70" : "text-[var(--text-muted)]"}`}>
                    {pick({ bn: "/মাস", en: "/month" })}
                  </span>
                </p>
                <p className={`mt-1 text-xs ${popular ? "text-white/60" : "text-[var(--text-muted)]"}`}>
                  {yearly
                    ? pick({ bn: "বার্ষিক বিলিংয়ে, প্রতি মাসের হিসাব", en: "Billed yearly, per-month equivalent" })
                    : pick({ bn: "মাসিক বিলিং", en: "Billed monthly" })}
                </p>

                <ul className="mt-7 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li
                      key={f.en}
                      className={`flex items-start gap-2.5 text-[15px] leading-[22px] font-medium ${
                        popular ? "text-white/90" : "text-[var(--text-main)] dark:text-zinc-100"
                      }`}
                    >
                      <Check className={`mt-0.5 h-5 w-5 shrink-0 ${popular ? "text-emerald-300" : "text-[var(--accent-cta)]"}`} aria-hidden="true" />
                      {pick(f)}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/booking"
                  className={`mt-8 inline-flex min-h-12 items-center justify-center rounded-lg px-5 py-3 text-base font-bold transition-all duration-300 hover:-translate-y-0.5 ${
                    popular
                      ? "bg-[var(--accent-cta)] text-white shadow-[0_12px_28px_rgba(16,185,129,0.4)] hover:bg-[var(--accent-cta-hover)]"
                      : "border border-[var(--bg-hero)] text-[var(--bg-hero)] hover:bg-[var(--bg-hero)] hover:text-white dark:border-white/40 dark:text-white"
                  }`}
                >
                  {pick({ bn: "এই প্ল্যান নিন", en: "Choose Plan" })}
                </Link>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-[var(--text-muted)]">
          {pick({
            bn: "ডেমো প্ল্যান দাম। সাধারণ সার্ভিস বুকিং আগের মতোই — কোনো সাবস্ক্রিপশন বাধ্যতামূলক নয়, অগ্রিম পেমেন্ট নেই।",
            en: "Demo plan pricing. Regular per-service booking works as before — no mandatory subscription, no advance payment.",
          })}
        </p>
      </div>
    </section>
  );
}
