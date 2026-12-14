"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";

export function CoverageMapSection() {
  const { locale, t, pick } = useI18n();
  const areas = SITE_CONFIG.contact.coverageAreas;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedArea = areas[selectedIndex] || areas[0];

  const mapQuery = encodeURIComponent(`${selectedArea.en}, Dhaka, Bangladesh`);
  const mapUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs sm:p-8 lg:grid-cols-12">
        {/* Left: Animated Google Map Card */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-2.5 shadow-sm">
            <div className="relative h-64 w-full overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800">
              <AnimatePresence mode="wait">
                <motion.iframe
                  key={selectedArea.en}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  title={`Map of ${selectedArea.en}, Dhaka`}
                  src={mapUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </AnimatePresence>
            </div>

            <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[var(--bg-surface)] px-4 py-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold text-[var(--text-primary)]">
                <MapPin className="h-4 w-4 text-[#5B14E6]" aria-hidden="true" />
                {pick(selectedArea)}
              </span>
              <span className="font-semibold text-[#5B14E6] dark:text-violet-300">
                {pick({ bn: "সেবা সচল", en: "Service Active" })}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Interactive Area Pills + Dynamic Book CTA */}
        <div className="lg:col-span-7">
          <p className="text-xs font-bold tracking-wider text-[#5B14E6] uppercase dark:text-violet-300">
            {SITE_CONFIG.isDemo
              ? t.home.coverageEyebrow
              : pick({ bn: "সেবা এলাকা", en: "Service Area" })}
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {t.home.coverageTitle}
          </h2>

          <div className="mt-5 flex flex-wrap gap-2">
            {areas.map((area, i) => {
              const active = i === selectedIndex;
              return (
                <button
                  key={area.en}
                  type="button"
                  onClick={() => setSelectedIndex(i)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                    active
                      ? "border-[#5B14E6] bg-[#5B14E6] text-white shadow-sm"
                      : "border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[#5B14E6]/50 hover:bg-[var(--bg-subtle)]"
                  }`}
                >
                  {pick(area)}
                </button>
              );
            })}
          </div>

          <div className="mt-7">
            <Link
              href={`/booking?area=${encodeURIComponent(selectedArea.en)}`}
              className="rabbit-btn text-sm"
            >
              <span>
                {locale === "bn"
                  ? `${selectedArea.bn} এলাকায় বুক করুন`
                  : `Book in ${selectedArea.en}`}
              </span>
              <ArrowRight className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
