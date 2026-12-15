"use client";

import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  Hammer,
  PaintRoller,
  Snowflake,
  Wrench,
  Zap,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { toBnDigits } from "@/lib/numerals";
import type { LocalizedText } from "@/types/booking";

const SERVICE_CARDS: {
  icon: typeof Zap;
  title: LocalizedText;
  description: LocalizedText;
  priceBdt: number;
  href: string;
}[] = [
  {
    icon: Zap,
    title: { bn: "ইলেকট্রিক্যাল", en: "Electrical" },
    description: {
      bn: "সুইচ, সকেট, ফ্যান ও ঘরের বৈদ্যুতিক সমস্যার নিরাপদ সমাধান।",
      en: "Safe solutions for switches, sockets, fans, and home electrical problems.",
    },
    priceBdt: 350,
    href: "/services/electrical-servicing",
  },
  {
    icon: Droplets,
    title: { bn: "প্লাম্বিং", en: "Plumbing" },
    description: {
      bn: "পানির লিক, কল, কমোড ও পাইপের সমস্যা দ্রুত ঠিক করা।",
      en: "Fast fixes for water leaks, taps, commodes, and pipe problems.",
    },
    priceBdt: 400,
    href: "/services/plumbing-water-line-repair",
  },
  {
    icon: PaintRoller,
    title: { bn: "রং ও পেইন্টিং", en: "Painting" },
    description: {
      bn: "ঘর, দেয়াল ও ফার্নিচারে পরিপাটি ও টেকসই রঙের কাজ।",
      en: "Neat, durable painting for rooms, walls, and furniture.",
    },
    priceBdt: 800,
    href: "/services/interior-exterior-wall-painting",
  },
  {
    icon: Snowflake,
    title: { bn: "এসি সার্ভিস", en: "AC Service" },
    description: {
      bn: "এসি পরিষ্কার, গ্যাস পরীক্ষা, পানি পড়া ও কুলিং সমস্যার সমাধান।",
      en: "AC cleaning, gas check, water dripping, and cooling solutions.",
    },
    priceBdt: 700,
    href: "/services/ac-servicing-repair",
  },
  {
    icon: Hammer,
    title: { bn: "কাঠ ও ফার্নিচার", en: "Wood & Furniture" },
    description: {
      bn: "দরজা, আলমারি, খাট ও কাঠের আসবাব যত্নে মেরামত।",
      en: "Careful repair of doors, wardrobes, beds, and wooden furniture.",
    },
    priceBdt: 500,
    href: "/services/general-repairs-property-maintenance",
  },
  {
    icon: Wrench,
    title: { bn: "ইনস্টলেশন", en: "Installation" },
    description: {
      bn: "টিভি, পর্দা, সিসিটিভি ও গিজার সঠিকভাবে বসানো।",
      en: "Proper fitting of TVs, curtains, CCTV, and geysers.",
    },
    priceBdt: 450,
    href: "/services?category=new-construction-installation",
  },
];

export function FeaturesGrid() {
  const { locale, pick } = useI18n();
  const fmtNum = (val: string | number) => (locale === "bn" ? toBnDigits(val) : String(val));

  return (
    <section className="bg-[var(--bg-tint)] py-16 md:py-24 dark:bg-white/5">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <p className="text-[17px] font-bold tracking-[0.04em] text-[var(--accent-badge)]">
          {pick({ bn: "আমাদের সার্ভিস", en: "Our Services" })}
        </p>
        <h2 className="font-display mt-1 text-[32px] leading-[38px] font-extrabold text-[var(--text-main)] sm:text-[40px] sm:leading-[45px] dark:text-zinc-50">
          {pick({ bn: "ঘরের সব কাজ, এক ঠিকানায়", en: "All Home Work, One Address" })}
        </h2>
        <p className="mt-4 max-w-[680px] text-lg leading-[30px] text-[var(--text-muted)]">
          {pick({
            bn: "প্রতিটি কাজে অভিজ্ঞ ও পরিচয় যাচাইকৃত মিস্ত্রি পাঠানো হয়।",
            en: "Experienced, identity-verified technicians are sent for every job.",
          })}
        </p>

        <div className="mt-[42px] grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.href + card.priceBdt}
                className="group flex flex-col rounded-2xl border border-[var(--border-light)] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-badge)]/50 hover:shadow-[0_20px_40px_rgba(36,20,94,0.10)] dark:bg-zinc-900"
              >
                <div className="flex h-[50px] w-[50px] items-center justify-center rounded-[14px] bg-[var(--bg-tint)] transition-colors group-hover:bg-[var(--bg-hero)]">
                  <Icon className="h-6 w-6 text-[var(--bg-hero)] transition-colors group-hover:text-white" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-4 text-[22px] leading-[25px] font-bold text-[var(--text-main)] dark:text-zinc-50">
                  {pick(card.title)}
                </h3>
                <p className="mt-2 flex-1 text-[17px] leading-[28px] text-[var(--text-muted)]">
                  {pick(card.description)}
                </p>
                <p className="mt-4 text-[17px] leading-[28px] font-bold text-[var(--accent-cta-hover)]">
                  {locale === "bn" ? `শুরু ৳${fmtNum(card.priceBdt)} থেকে` : `From ৳${fmtNum(card.priceBdt)}`}
                </p>
                <Link
                  href={card.href}
                  className="mt-1 inline-flex items-center gap-1.5 text-[17px] font-bold text-[var(--bg-hero)] hover:underline dark:text-white"
                >
                  {pick({ bn: "বিস্তারিত দেখুন", en: "View Details" })}
                  <ArrowRight className="h-[17px] w-[17px] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
