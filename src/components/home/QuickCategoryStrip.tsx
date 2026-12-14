"use client";

import Link from "next/link";
import {
  Droplets,
  Flame,
  HardHat,
  KeyRound,
  Layers,
  Paintbrush,
  Sofa,
  Wind,
  Zap,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

const QUICK_CATEGORIES = [
  {
    icon: Wind,
    label: { bn: "এসি ও ফ্রিজ", en: "AC & Fridge" },
    href: "/services/ac-servicing-repair",
  },
  {
    icon: Zap,
    label: { bn: "ইলেকট্রিক্যাল", en: "Electrical" },
    href: "/services/electrical-servicing",
  },
  {
    icon: Flame,
    label: { bn: "গ্যাস স্টোভ", en: "Gas Stove" },
    href: "/services/gas-stove-servicing",
  },
  {
    icon: KeyRound,
    label: { bn: "লক সার্ভিস", en: "Lock Service" },
    href: "/services/door-lock-repair-unlocking",
  },
  {
    icon: Layers,
    label: { bn: "গ্লাস ওয়ার্ক", en: "Glass Work" },
    href: "/services/glass-installation-repair",
  },
  {
    icon: Droplets,
    label: { bn: "প্লাম্বিং", en: "Plumbing" },
    href: "/services/plumbing-water-line-repair",
  },
  {
    icon: Paintbrush,
    label: { bn: "ওয়াল পেইন্টিং", en: "Wall Painting" },
    href: "/services/interior-exterior-wall-painting",
  },
  {
    icon: Sofa,
    label: { bn: "ইন্টেরিয়র", en: "Interior" },
    href: "/services/interior-decoration-renovation",
  },
  {
    icon: HardHat,
    label: { bn: "কনস্ট্রাকশন", en: "Construction" },
    href: "/services?category=new-construction-installation",
  },
];

export function QuickCategoryStrip() {
  const { pick } = useI18n();

  return (
    <section className="mx-auto mt-6 max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3 shadow-sm sm:grid-cols-5 lg:grid-cols-9">
        {QUICK_CATEGORIES.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Link
              key={idx}
              href={item.href}
              className="group flex flex-col items-center justify-center gap-2 rounded-xl px-2 py-3 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--bg-subtle)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[#5B14E6] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#5B14E6] group-hover:text-white group-hover:shadow-md dark:text-violet-300">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-semibold text-[var(--text-primary)] group-hover:text-[#5B14E6] dark:group-hover:text-violet-300">
                {pick(item.label)}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
