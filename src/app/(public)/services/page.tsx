"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Building2, Filter, HardHat, Home, Layers, RotateCcw, Search } from "lucide-react";
import { ServiceCard } from "@/components/services/ServiceCard";
import { SERVICE_CATEGORIES, SERVICES } from "@/config/services";
import { useI18n } from "@/lib/i18n/context";
import type { PropertyType, ServiceCategoryId } from "@/types/booking";

function ServicesCatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlCat = searchParams.get("category") as ServiceCategoryId | null;
  const urlProp = searchParams.get("property") as PropertyType | null;

  const { t, pick } = useI18n();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategoryId | "all">(
    urlCat && SERVICE_CATEGORIES.some((c) => c.id === urlCat) ? urlCat : "all"
  );
  const [selectedProperty, setSelectedProperty] = useState<PropertyType | "all">(
    urlProp === "residential" || urlProp === "commercial" || urlProp === "new-construction"
      ? urlProp
      : "all"
  );
  const [query, setQuery] = useState("");

  // Sync state whenever URL searchParams change (e.g., clicking Home/Footer links)
  useEffect(() => {
    setSelectedCategory(
      urlCat && SERVICE_CATEGORIES.some((c) => c.id === urlCat) ? urlCat : "all"
    );
    setSelectedProperty(
      urlProp === "residential" || urlProp === "commercial" || urlProp === "new-construction"
        ? urlProp
        : "all"
    );
  }, [urlCat, urlProp]);

  const updateUrlParams = (cat: ServiceCategoryId | "all", prop: PropertyType | "all") => {
    const params = new URLSearchParams();
    if (cat !== "all") params.set("category", cat);
    if (prop !== "all") params.set("property", prop);
    const qs = params.toString();
    router.replace(qs ? `/services?${qs}` : "/services", { scroll: false });
  };

  const handleCategorySelect = (cat: ServiceCategoryId | "all") => {
    setSelectedCategory(cat);
    updateUrlParams(cat, selectedProperty);
  };

  const handlePropertySelect = (prop: PropertyType | "all") => {
    setSelectedProperty(prop);
    updateUrlParams(selectedCategory, prop);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((service) => {
      if (selectedCategory !== "all" && service.categoryId !== selectedCategory) return false;
      if (selectedProperty !== "all" && !service.propertyTypes.includes(selectedProperty)) return false;
      if (!q) return true;
      return (
        service.title.bn.toLowerCase().includes(q) ||
        service.title.en.toLowerCase().includes(q) ||
        service.shortDescription.bn.toLowerCase().includes(q) ||
        service.shortDescription.en.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, selectedProperty, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-bold tracking-wider text-[#5B14E6] uppercase dark:text-violet-300">
          {t.servicesPage.eyebrow}
        </p>
        <h1 className="font-display mt-1 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {t.servicesPage.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          {t.servicesPage.subtitle}
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 space-y-4 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-xs sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.common.searchPlaceholder}
              aria-label={t.common.searchPlaceholder}
              className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] py-3 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: t.common.allCategories, icon: Filter },
                { id: "residential", label: "Residential", icon: Home },
                { id: "commercial", label: "Commercial", icon: Building2 },
                { id: "new-construction", label: "New Construction", icon: HardHat },
              ] as const
            ).map((prop) => {
              const Icon = prop.icon;
              const active = selectedProperty === prop.id;
              return (
                <button
                  key={prop.id}
                  type="button"
                  onClick={() => handlePropertySelect(prop.id)}
                  className={`${
                    active ? "rabbit-btn" : "rabbit-btn-outline"
                  } !rounded-xl !px-3.5 !py-2 text-xs`}
                >
                  <Icon className="rabbit-btn-icon h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{prop.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2.5 border-t border-[var(--border-color)] pt-4">
          <button
            type="button"
            onClick={() => handleCategorySelect("all")}
            className={`${
              selectedCategory === "all" ? "rabbit-btn" : "rabbit-btn-outline"
            } !rounded-full !px-4 !py-2 text-xs`}
          >
            <Layers className="rabbit-btn-icon h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {t.servicesPage.allTab} ({SERVICES.length})
            </span>
          </button>
          {SERVICE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySelect(cat.id)}
                className={`${
                  active ? "rabbit-btn" : "rabbit-btn-outline"
                } !rounded-full !px-4 !py-2 text-xs`}
              >
                <Layers className="rabbit-btn-icon h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {cat.code}. {pick(cat.title)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[var(--border-color)] bg-[var(--bg-surface)] p-12 text-center">
          <p className="text-sm text-[var(--text-muted)]">{t.common.noResults}</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
              setSelectedProperty("all");
              router.replace("/services", { scroll: false });
            }}
            className="rabbit-btn mt-4 !text-xs"
          >
            <RotateCcw className="rabbit-btn-icon h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.common.resetFilters}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading services...</div>}>
      <ServicesCatalogContent />
    </Suspense>
  );
}
