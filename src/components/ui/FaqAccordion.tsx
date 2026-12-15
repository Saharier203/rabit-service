"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { LocalizedText } from "@/types/booking";
import { useI18n } from "@/lib/i18n/context";

export interface FaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const { pick } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="w-full">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="border-b border-stone-200 dark:border-white/10">
            <h3 className="m-0 p-0">
              <button
                type="button"
                className="flex min-h-[62px] w-full items-center justify-between gap-4 py-[17px] text-left"
                id={`faq-q-${idx}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${idx}`}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
              >
                <span className="text-[17px] leading-[28px] font-semibold text-zinc-900 dark:text-zinc-50">
                  {pick(item.q)}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-6 w-6 shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-[var(--accent-badge)]" : "text-zinc-900 dark:text-zinc-50"
                  }`}
                />
              </button>
            </h3>
            <div
              id={`faq-a-${idx}`}
              role="region"
              aria-labelledby={`faq-q-${idx}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pr-10 pb-[38px] text-[17px] leading-[28px] text-gray-600 dark:text-zinc-400">
                  {pick(item.a)}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
