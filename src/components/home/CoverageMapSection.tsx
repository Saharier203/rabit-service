"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Hand, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import type { LocalizedText } from "@/types/booking";

// Homepage reference areas (order per Figma). Global config areas remain unchanged for other pages.
const REF_AREAS: LocalizedText[] = [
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

export function CoverageMapSection() {
  const { pick } = useI18n();
  const areas = REF_AREAS;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mapActive, setMapActive] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const selectedArea = areas[selectedIndex] || areas[0];

  const mapQuery = encodeURIComponent(`${selectedArea.en}, Dhaka, Bangladesh`);
  const mapUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  // Re-lock map overlay when section scrolls out of view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0] && !entries[0].isIntersecting) {
          setMapActive(false);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white dark:bg-zinc-900 py-16 lg:py-20">
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-2">
        {/* Left: Map card (peach frame, white location bar) */}
        <div className="rounded-3xl bg-orange-50/80 dark:bg-white/5 p-6">
          <div className="relative h-[300px] overflow-hidden rounded-2xl bg-sky-100 dark:bg-zinc-800 sm:h-[340px]">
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

            {/* Mobile tap-to-activate overlay so vertical scroll is never trapped */}
            {!mapActive && (
              <button
                type="button"
                onClick={() => setMapActive(true)}
                className="absolute inset-0 z-10 flex items-center justify-center bg-black/15 sm:hidden"
                aria-label={pick({
                  bn: "ম্যাপ ব্যবহার করতে ট্যাপ করুন",
                  en: "Tap to use map",
                })}
              >
                <span className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-cyan-900/90 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-xs">
                  <Hand className="h-3.5 w-3.5 text-red-100" aria-hidden="true" />
                  <span>
                    {pick({
                      bn: "ম্যাপ ব্যবহার করতে ট্যাপ করুন",
                      en: "Tap to use map",
                    })}
                  </span>
                </span>
              </button>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 rounded-[14px] bg-white dark:bg-zinc-900 px-[18px] py-[13px] shadow-[0_16px_40px_rgba(15,76,92,0.10)]">
            <span className="inline-flex items-center gap-[9px] text-[17px] font-bold text-zinc-900 dark:text-zinc-50">
              <MapPin className="h-[18px] w-[18px] text-orange-500" aria-hidden="true" />
              {pick(selectedArea)}
            </span>
            <span className="text-right text-sm text-gray-600 dark:text-zinc-400">
              {pick({
                bn: "এই এলাকায় ২ ঘণ্টায় পৌঁছাই",
                en: "We reach this area in 2 hours",
              })}
            </span>
          </div>
        </div>

        {/* Right: heading + area chips */}
        <div>
          <p className="text-[17px] font-bold tracking-[0.04em] text-orange-500">
            {pick({ bn: "সেবা এলাকা", en: "Service Area" })}
          </p>
          <h2 className="font-display mt-1 text-[32px] leading-[38px] font-extrabold text-zinc-900 dark:text-zinc-50 sm:text-[40px] sm:leading-[45px]">
            {pick({ bn: "ঢাকার কাছেই আছি", en: "Close to You in Dhaka" })}
          </h2>
          <p className="mt-4 text-lg leading-[30px] text-gray-600 dark:text-zinc-400">
            {pick({ bn: "আপনার এলাকা বেছে দেখুন।", en: "Select your area to see it on the map." })}
          </p>

          <div className="mt-[42px] flex flex-wrap gap-2.5">
            {areas.map((area, i) => {
              const active = i === selectedIndex;
              return (
                <button
                  key={area.en}
                  type="button"
                  onClick={() => setSelectedIndex(i)}
                  aria-pressed={active}
                  className={`inline-flex min-h-[46px] items-center justify-center rounded-xl px-5 py-2.5 text-[17px] font-semibold transition-colors ${
                    active
                      ? "bg-orange-500 text-white"
                      : "border border-stone-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-cyan-900 dark:text-sky-100 hover:bg-orange-50/80 dark:hover:bg-white/10"
                  }`}
                >
                  {pick(area)}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
