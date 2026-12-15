"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { RabbitServiceHeroGraphic } from "@/components/home/RabbitServiceHeroGraphic";
import { SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import type { LocalizedText } from "@/types/booking";

const AREAS: LocalizedText[] = [
  { bn: "রামপুরা", en: "Rampura" },
  { bn: "বাড্ডা", en: "Badda" },
  { bn: "মতিঝিল", en: "Motijheel" },
  { bn: "মিরপুর", en: "Mirpur" },
  { bn: "উত্তরা", en: "Uttara" },
  { bn: "ধানমন্ডি", en: "Dhanmondi" },
  { bn: "গুলশান", en: "Gulshan" },
  { bn: "মোহাম্মদপুর", en: "Mohammadpur" },
  { bn: "বনশ্রী", en: "Banasree" },
  { bn: "খিলগাঁও", en: "Khilgaon" },
];

export function Hero() {
  const { locale, pick } = useI18n();
  const router = useRouter();
  const [quickService, setQuickService] = useState("");
  const [quickArea, setQuickArea] = useState("");

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (quickService) params.set("service", quickService);
    if (quickArea) params.set("area", quickArea);
    const query = params.toString();
    router.push(query ? `/booking?${query}` : "/booking");
  };

  const highlights: LocalizedText[] = [
    { bn: "NID-যাচাইকৃত ও অভিজ্ঞ মিস্ত্রি", en: "NID-verified, experienced technicians" },
    { bn: "আগেই স্বচ্ছ দাম — লুকানো খরচ নেই", en: "Upfront transparent pricing — no hidden costs" },
    { bn: "৭ দিনের ফ্রি রি-সার্ভিস নিশ্চয়তা", en: "7-day free re-service guarantee" },
  ];

  const selectClass =
    "h-14 w-full appearance-none rounded-xl border border-white/20 bg-white px-[18px] pr-10 text-[17px] text-zinc-900 outline-none focus:border-[var(--accent-cta)]";

  return (
    <section id="home-hero" className="relative -mt-[72px] bg-white pt-[72px] dark:bg-zinc-900">
      {/* Soft tint glows on white (keeps the violet/emerald accents without a harsh full-bleed purple) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 right-[-6%] h-80 w-80 rounded-full bg-[var(--bg-tint)] blur-3xl" />
        <div className="absolute bottom-[-30%] left-[-6%] h-80 w-80 rounded-full bg-emerald-50 blur-3xl dark:bg-emerald-500/10" />
      </div>
      <div className="relative mx-auto w-full max-w-[1200px] px-4 pt-12 pb-14 sm:px-6 lg:pt-16 lg:pb-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left column */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--bg-tint)] px-3.5 py-1.5 text-sm font-semibold text-[var(--bg-hero)]">
              <Sparkles className="h-4 w-4 text-[var(--accent-badge)]" aria-hidden="true" />
              {pick({
                bn: "নতুন • দ্রুত বুকিং ও ২ ঘণ্টায় পৌঁছানো",
                en: "New • Faster booking & 2-hour arrival",
              })}
            </span>

            <h1 className="font-display mt-5 max-w-[580px] text-[42px] leading-[1.12] font-extrabold tracking-tight text-[var(--text-main)] sm:text-5xl lg:text-[56px] dark:text-zinc-50">
              {locale === "bn" ? (
                <>
                  মাত্র <span className="text-[var(--accent-cta-hover)]">২ ঘণ্টায়</span> আপনার দরজায় দক্ষ মিস্ত্রি
                </>
              ) : (
                <>
                  A skilled technician at your door in just <span className="text-[var(--accent-cta-hover)]">2 hours</span>
                </>
              )}
            </h1>

            <p className="mt-5 max-w-[560px] text-lg leading-8 text-[var(--text-muted)]">
              {pick({
                bn: "ইলেকট্রিক্যাল থেকে এসি, প্লাম্বিং থেকে ইনস্টলেশন—যাচাইকৃত মিস্ত্রি, স্বচ্ছ দাম ও নির্ভরযোগ্য সেবা, সব এক ঠিকানায়।",
                en: "From electrical to AC, plumbing to installation — verified technicians, transparent pricing, and dependable service, all in one place.",
              })}
            </p>

            <ul className="mt-6 space-y-3">
              {highlights.map((h) => (
                <li key={h.en} className="flex items-center gap-3 text-[16px] font-semibold text-[var(--text-main)] dark:text-zinc-100">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-50 dark:bg-emerald-500/15">
                    <Check className="h-4 w-4 text-[var(--accent-cta-hover)]" aria-hidden="true" />
                  </span>
                  {pick(h)}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/booking"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-cta)] px-6 py-3 text-base font-bold text-white shadow-[0_12px_28px_rgba(16,185,129,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-cta-hover)] sm:w-auto"
              >
                {pick({ bn: "অনলাইনে বুক করুন", en: "Book Online" })}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-light)] bg-white px-6 py-3 text-base font-bold text-[var(--bg-dark)] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-badge)]/50 hover:bg-[var(--bg-tint)] sm:w-auto dark:bg-zinc-900 dark:text-white"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {pick({ bn: "এখনই কল করুন", en: "Call Now" })}
              </a>
            </div>

            <p className="mt-4 text-sm font-medium text-[var(--text-muted)]">
              {pick({
                bn: "অগ্রিম পেমেন্ট নেই • কাজ শেষে পেমেন্ট • মিস্ত্রি পৌঁছানোর আগে বাতিল করা যায়",
                en: "No advance payment • Pay after the work • Cancel anytime before arrival",
              })}
            </p>
          </div>

          {/* Right column — animated truck illustration in a glass panel */}
          <div className="group relative mx-auto w-full max-w-[520px]">
            <div className="relative rounded-[28px] border border-[var(--border-light)] bg-[var(--bg-tint)] p-5 shadow-[0_24px_48px_rgba(36,20,94,0.10)] transition-transform duration-300 group-hover:-translate-y-1 sm:p-7 dark:bg-white/5">
              <div className="flex items-center justify-between">
                <p className="inline-flex items-center gap-2 text-sm font-bold text-[var(--text-main)] dark:text-zinc-100">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-cta)]" />
                  </span>
                  {pick({ bn: "মিস্ত্রি পথে আছেন", en: "Technician on the way" })}
                </p>
                <Link
                  href="/track-booking"
                  className="inline-flex items-center gap-1 text-sm font-bold text-[var(--bg-hero)] transition-colors hover:text-[var(--accent-cta-hover)]"
                >
                  {pick({ bn: "ট্র্যাক করুন", en: "Track" })}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <RabbitServiceHeroGraphic
                className="mx-auto mt-2"
                hoursLabel={locale === "bn" ? "২ ঘণ্টা" : "2 Hours"}
              />
            </div>

            {/* Floating glass mini-cards */}
            <div className="absolute -top-5 -right-2 flex items-center gap-2.5 rounded-2xl border border-[var(--border-light)] bg-white/90 px-3.5 py-2.5 shadow-[0_16px_32px_rgba(27,14,69,0.25)] backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-1.5 sm:-right-5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--bg-tint)]">
                <Clock className="h-5 w-5 text-[var(--bg-hero)]" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-extrabold text-[var(--text-main)]">
                  {locale === "bn" ? "~২ ঘণ্টায় পৌঁছানো" : "~2-hour arrival"}
                </span>
                <span className="block text-xs text-[var(--text-muted)]">
                  {pick({ bn: "ঢাকার তালিকাভুক্ত এলাকায়", en: "In listed Dhaka areas" })}
                </span>
              </span>
            </div>

            <div className="absolute -bottom-5 -left-2 flex items-center gap-2.5 rounded-2xl border border-[var(--border-light)] bg-white/90 px-3.5 py-2.5 shadow-[0_16px_32px_rgba(27,14,69,0.25)] backdrop-blur-md transition-transform duration-300 group-hover:translate-y-1.5 sm:-left-5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50">
                <ShieldCheck className="h-5 w-5 text-[var(--accent-cta-hover)]" aria-hidden="true" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-extrabold text-[var(--text-main)]">
                  {pick({ bn: "যাচাইকৃত মিস্ত্রি", en: "Verified technician" })}
                </span>
                <span className="block text-xs text-[var(--text-muted)]">
                  {pick({ bn: "৭ দিনের নিশ্চয়তাসহ", en: "With 7-day guarantee" })}
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Quick booking card */}
        <form
          onSubmit={handleQuickSearch}
          className="mt-16 flex w-full flex-col gap-4 rounded-2xl border border-white/15 bg-[var(--bg-dark)]/90 p-5 shadow-[0_24px_48px_rgba(27,14,69,0.35)] backdrop-blur-md lg:flex-row lg:items-center"
        >
          <div className="shrink-0">
            <p className="text-xs font-semibold tracking-wide text-white/60 uppercase">
              {pick({ bn: "দ্রুত বুকিং", en: "Quick Booking" })}
            </p>
            <p className="font-display text-base font-bold whitespace-nowrap text-white">
              {pick({ bn: "কী কাজ দরকার?", en: "What work do you need?" })}
            </p>
          </div>

          <div className="relative flex-1">
            <select
              value={quickService}
              onChange={(e) => setQuickService(e.target.value)}
              aria-label={pick({ bn: "সার্ভিস বেছে নিন", en: "Select a service" })}
              className={selectClass}
            >
              <option value="">{pick({ bn: "সার্ভিস বেছে নিন", en: "Select a service" })}</option>
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {pick(s.chipLabel ?? s.title)}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-5 w-5 -translate-y-1/2 text-zinc-900" aria-hidden="true" />
          </div>

          <div className="relative flex-1">
            <select
              value={quickArea}
              onChange={(e) => setQuickArea(e.target.value)}
              aria-label={pick({ bn: "এলাকা বেছে নিন", en: "Select an area" })}
              className={selectClass}
            >
              <option value="">{pick({ bn: "এলাকা বেছে নিন", en: "Select an area" })}</option>
              {AREAS.map((area) => (
                <option key={area.en} value={area.en}>
                  {pick(area)}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-5 w-5 -translate-y-1/2 text-zinc-900" aria-hidden="true" />
          </div>

          <button
            type="submit"
            className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--accent-cta)] px-6 py-2.5 text-base font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-cta-hover)] lg:min-h-14 lg:w-auto"
          >
            <Search className="h-[18px] w-[18px]" aria-hidden="true" />
            {pick({ bn: "মিস্ত্রি খুঁজুন", en: "Find a Technician" })}
          </button>
        </form>
      </div>
    </section>
  );
}
