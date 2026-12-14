"use client";

import Link from "next/link";
import { ArrowRight, Clock, Eye } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { getCategoryById } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import type { ServiceItem } from "@/types/booking";

export function ServiceCard({ service }: { service: ServiceItem }) {
  const { t, pick } = useI18n();
  const category = getCategoryById(service.categoryId);

  return (
    <article className="group flex h-full flex-col justify-between rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#5B14E6]/45 hover:shadow-xl dark:hover:border-violet-500/45">
      <div>
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[#5B14E6] transition-transform duration-300 group-hover:scale-105 dark:text-violet-300">
            <ServiceIcon name={service.iconName} className="h-5 w-5" />
          </div>
          {category && (
            <span className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-[11px] font-semibold text-[#5B14E6] dark:text-violet-300">
              {pick(category.title)}
            </span>
          )}
        </div>

        <h3 className="font-display text-lg font-bold leading-snug text-[var(--text-primary)]">
          {pick(service.title)}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--text-muted)]">
          {pick(service.shortDescription)}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {service.propertyTypes.map((pt) => (
            <span
              key={pt}
              className="rounded-md border border-[var(--border-color)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-muted)]"
            >
              {pt === "residential"
                ? "Residential"
                : pt === "commercial"
                  ? "Commercial"
                  : "New Construction"}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 border-t border-[var(--border-color)] pt-4">
        <div className="mb-3.5 flex items-center justify-between text-xs">
          <span className="font-bold text-[#5B14E6] dark:text-violet-300">
            {t.common.startingFrom} {service.demoStartingPriceBdt}{" "}
            {SITE_CONFIG.isDemo ? t.common.demoLabel : ""}
          </span>
          <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {pick(service.demoDuration)}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href={`/services/${service.slug}`}
            className="rabbit-btn-outline flex-1 !rounded-xl !px-3 !py-2 text-xs"
          >
            <Eye className="rabbit-btn-icon h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.common.viewDetails}</span>
          </Link>
          <Link
            href={`/booking?service=${service.slug}`}
            className="rabbit-btn flex-1 !rounded-xl !px-3 !py-2 text-xs"
          >
            <span>{t.nav.bookNow}</span>
            <ArrowRight className="rabbit-btn-icon h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
