"use client";

import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import type { LocalizedText } from "@/types/booking";

const STEPS: { num: LocalizedText; title: LocalizedText; description: LocalizedText }[] = [
  {
    num: { bn: "০১", en: "01" },
    title: { bn: "সার্ভিস বেছে নিন", en: "Choose a Service" },
    description: { bn: "ফোনে বা অনলাইনে সমস্যাটি জানান।", en: "Tell us the problem by phone or online." },
  },
  {
    num: { bn: "০২", en: "02" },
    title: { bn: "দাম বুঝে নিন", en: "Understand the Price" },
    description: { bn: "সম্ভাব্য খরচ আগেই জেনে নিন।", en: "Know the estimated cost beforehand." },
  },
  {
    num: { bn: "০৩", en: "03" },
    title: { bn: "মিস্ত্রি পৌঁছাবে", en: "Technician Arrives" },
    description: { bn: "যাচাইকৃত মিস্ত্রি ২ ঘণ্টায় আসবেন।", en: "A verified technician will arrive within 2 hours." },
  },
  {
    num: { bn: "০৪", en: "04" },
    title: { bn: "কাজ বুঝে নিন", en: "Receive the Work" },
    description: { bn: "কাজ শেষে পেমেন্ট ও ৭ দিনের নিশ্চয়তা।", en: "Pay after completion, with a 7-day guarantee." },
  },
];

function Eyebrow({ text }: { text: string }) {
  return <p className="text-[17px] font-bold tracking-[0.04em] text-[var(--accent-badge)]">{text}</p>;
}

function Title({ text }: { text: string }) {
  return (
    <h2 className="font-display mt-1 text-[32px] leading-[38px] font-extrabold text-[var(--text-main)] sm:text-[40px] sm:leading-[45px] dark:text-zinc-50">
      {text}
    </h2>
  );
}

function BulletList({ items }: { items: LocalizedText[] }) {
  const { pick } = useI18n();
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item.en} className="flex items-start gap-3 text-[17px] leading-[26px] font-medium text-[var(--text-main)] dark:text-zinc-100">
          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-50 dark:bg-emerald-500/15">
            <Check className="h-4 w-4 text-[var(--accent-cta-hover)]" aria-hidden="true" />
          </span>
          {pick(item)}
        </li>
      ))}
    </ul>
  );
}

export function FeatureShowcase() {
  const { locale, pick } = useI18n();

  return (
    <section className="bg-white py-16 md:py-24 dark:bg-zinc-900">
      <div className="mx-auto w-full max-w-[1200px] space-y-20 px-4 sm:px-6">
        {/* Row 1 — How it works (visual left, copy right) */}
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-[var(--border-light)] bg-[var(--bg-tint)] p-6 shadow-[0_20px_40px_rgba(36,20,94,0.08)] sm:p-8 dark:bg-white/5">
            <div className="space-y-5">
              {STEPS.map((step, i) => (
                <div key={step.num.en} className="relative flex gap-4">
                  {i < STEPS.length - 1 && (
                    <span aria-hidden="true" className="absolute top-12 left-[23px] h-[calc(100%-36px)] w-0.5 bg-[var(--accent-badge)]/25" />
                  )}
                  <span
                    className={`font-display relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full text-base font-extrabold text-white ${
                      i === STEPS.length - 1 ? "bg-[var(--accent-cta)]" : "bg-[var(--bg-hero)]"
                    }`}
                  >
                    {pick(step.num)}
                  </span>
                  <div className="rounded-2xl border border-[var(--border-light)] bg-white px-4 py-3 flex-1 dark:bg-zinc-900">
                    <p className="font-display text-[17px] font-bold text-[var(--text-main)] dark:text-zinc-50">{pick(step.title)}</p>
                    <p className="mt-0.5 text-sm text-[var(--text-muted)]">{pick(step.description)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Eyebrow text={pick({ bn: "কীভাবে কাজ হয়", en: "How It Works" })} />
            <Title text={pick({ bn: "চার ধাপে নিশ্চিন্ত সমাধান", en: "Peace of Mind in Four Steps" })} />
            <p className="mt-4 text-lg leading-[30px] text-[var(--text-muted)]">
              {pick({
                bn: "একটি সাধারণ কল বা অনলাইন বুকিং থেকেই সব শুরু — বাকিটা আমরা সামলে নিই।",
                en: "It all starts with a simple call or online booking — we handle the rest.",
              })}
            </p>
            <BulletList
              items={[
                { bn: "বুকিংয়ের পর দ্রুত কল করে বিস্তারিত নিশ্চিত করা হয়", en: "We call back quickly to confirm your booking details" },
                { bn: "স্বচ্ছ আনুমানিক দাম আগেই জানানো হয়", en: "Transparent estimated pricing shared upfront" },
                { bn: "কাজ শেষ হওয়ার পরই পেমেন্ট — অগ্রিম নেই", en: "Pay only after the work is done — no advance payment" },
              ]}
            />
            <Link
              href="/booking"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-lg bg-[var(--accent-cta)] px-6 py-3 text-base font-bold text-white shadow-[0_12px_28px_rgba(16,185,129,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-cta-hover)]"
            >
              {pick({ bn: "২ মিনিটে বুক করুন", en: "Book in 2 Minutes" })}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Row 2 — 7-day guarantee (copy left, visual right) */}
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="lg:order-2">
            <div className="hero-bg relative overflow-hidden rounded-3xl p-8 shadow-[0_24px_48px_rgba(36,20,94,0.18)] sm:p-10">
              <p className="font-display text-[110px] leading-[110px] font-extrabold text-emerald-300">
                {locale === "bn" ? "৭" : "7"}
              </p>
              <p className="mt-2 text-[17px] font-bold text-white/85">
                {pick({ bn: "দিনের সার্ভিস নিশ্চয়তা", en: "Service Guarantee" })}
              </p>
              <h3 className="font-display mt-1 max-w-[420px] text-[28px] leading-[34px] font-extrabold text-white">
                {pick({ bn: "একই সমস্যা হলে আবার ঠিক করব—ফ্রি", en: "Same issue again? We fix it free." })}
              </h3>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-sm font-bold text-white backdrop-blur-md">
                <ShieldCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                {pick({ bn: "ফ্রি রি-সার্ভিস ভিজিট", en: "Free re-service visit" })}
              </span>
            </div>
          </div>

          <div className="lg:order-1">
            <Eyebrow text={pick({ bn: "আমাদের নিশ্চয়তা", en: "Our Guarantee" })} />
            <Title text={pick({ bn: "আস্থার সঙ্গে প্রতিটি কাজ", en: "Every Job, Backed by Trust" })} />
            <p className="mt-4 text-lg leading-[30px] text-[var(--text-muted)]">
              {pick({
                bn: "কাজ শেষ হওয়ার ৭ দিনের মধ্যে একই সমস্যা পুনরাবৃত্তি হলে সার্ভিস চার্জ ছাড়াই মিস্ত্রি পাঠাব।",
                en: "If the same issue recurs within 7 days of service completion, we will send a technician again with no service charge.",
              })}
            </p>
            <BulletList
              items={[
                { bn: "শুধুমাত্র লেবার চার্জ ফ্রি — যন্ত্রাংশের দাম আলাদাভাবে জানানো হয়", en: "Labour charge waived — any parts cost is communicated separately" },
                { bn: "একই রিপোর্ট করা সমস্যার জন্যই প্রযোজ্য", en: "Applies to the same reported issue only" },
                { bn: "যাচাইকৃত মিস্ত্রির প্রোফাইল ও ব্যাজ দেখে নিশ্চিত হওয়া যায়", en: "Confirm verification from the technician's profile badge" },
              ]}
            />
            <Link
              href="/about#guarantee"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-lg border border-[var(--border-light)] px-6 py-3 text-base font-bold text-[var(--bg-dark)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-badge)]/50 hover:bg-[var(--bg-tint)] dark:text-white"
            >
              {pick({ bn: "পূর্ণ শর্ত দেখুন", en: "View Full Terms" })}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
