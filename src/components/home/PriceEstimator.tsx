"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SERVICES } from "@/config/services";
import { useI18n } from "@/lib/i18n/context";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

function toEnDigits(value: string): string {
  return value.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
}

const selectClass =
  "h-12 w-full appearance-none rounded-xl border border-stone-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-[18px] pr-10 text-[17px] font-semibold text-zinc-900 dark:text-zinc-50 outline-none transition-colors focus:border-orange-500";

export function PriceEstimator() {
  const { locale, pick } = useI18n();
  const [serviceSlug, setServiceSlug] = useState("electrical-servicing");
  const [taskIndex, setTaskIndex] = useState(0);

  const service = SERVICES.find((s) => s.slug === serviceSlug) || SERVICES[0];
  if (!service) return null;
  const priceBdt = locale === "bn" ? service.demoStartingPriceBdt : toEnDigits(service.demoStartingPriceBdt);

  return (
    <div className="rounded-[18px] border border-stone-200 dark:border-white/10 bg-orange-50/80 dark:bg-white/5 p-6 sm:p-[42px]">
      <p className="text-[17px] font-bold tracking-[0.04em] text-orange-500">
        {pick({ bn: "দাম আন্দাজ", en: "Price Estimate" })}
      </p>
      <h2 className="font-display mt-1 text-[32px] leading-[38px] font-extrabold text-zinc-900 dark:text-zinc-50 sm:text-[40px] sm:leading-[45px]">
        {pick({ bn: "কাজের খরচ বুঝে নিন", en: "Understand the Job Cost" })}
      </h2>
      <p className="mt-4 max-w-[560px] text-[17px] leading-[28px] text-gray-600 dark:text-zinc-400">
        {pick({
          bn: "সার্ভিস ও কাজের ধরন বেছে নিলেই আনুমানিক শুরুর দাম দেখুন।",
          en: "Choose a service and job type to see the approximate starting price.",
        })}
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-3 md:items-end">
        <div>
          <label htmlFor="estimator-service" className="mb-2 block text-[17px] font-semibold text-zinc-900 dark:text-zinc-50">
            {pick({ bn: "সার্ভিস", en: "Service" })}
          </label>
          <div className="relative">
            <select
              id="estimator-service"
              className={selectClass}
              value={service.slug}
              onChange={(e) => {
                setServiceSlug(e.target.value);
                setTaskIndex(0);
              }}
            >
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {pick(s.chipLabel ?? s.title)}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3.5 h-5 w-5 -translate-y-1/2 text-zinc-900 dark:text-zinc-50"
              aria-hidden="true"
            />
          </div>
        </div>

        <div>
          <label htmlFor="estimator-task" className="mb-2 block text-[17px] font-semibold text-zinc-900 dark:text-zinc-50">
            {pick({ bn: "কাজ", en: "Job" })}
          </label>
          <div className="relative">
            <select
              id="estimator-task"
              className={selectClass}
              value={taskIndex}
              onChange={(e) => setTaskIndex(Number(e.target.value))}
            >
              {service.tasks.map((task, i) => (
                <option key={i} value={i}>
                  {pick(task)}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3.5 h-5 w-5 -translate-y-1/2 text-zinc-900 dark:text-zinc-50"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="rounded-[14px] border border-stone-200 dark:border-white/10 bg-white dark:bg-zinc-900 p-[18px]">
          <p className="text-[17px] text-zinc-900 dark:text-zinc-50">
            {pick({ bn: "আনুমানিক খরচ", en: "Estimated Cost" })}
          </p>
          <p className="font-display mt-1 text-[32px] leading-[36px] font-extrabold text-orange-500">
            {locale === "bn" ? `${priceBdt} থেকে` : `From ${priceBdt}`}
          </p>
          <p className="mt-1 text-sm leading-[22px] text-gray-600 dark:text-zinc-400">
            {pick({
              bn: "চূড়ান্ত দাম মিস্ত্রি দেখে জানাবে",
              en: "Final price will be confirmed by the technician",
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
