"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  HardHat,
  Home,
  Phone,
  SearchCheck,
  ShieldCheck,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { CoverageMapSection } from "@/components/home/CoverageMapSection";
import { HomeTeamSection } from "@/components/home/HomeTeamSection";
import { QuickCategoryStrip } from "@/components/home/QuickCategoryStrip";
import { QuickFilterBar } from "@/components/home/QuickFilterBar";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { RabbitButtonLink } from "@/components/ui/RabbitButton";
import { SectionCta } from "@/components/ui/SectionCta";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SERVICE_CATEGORIES, SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { toBnDigits } from "@/lib/numerals";

export default function HomePage() {
  const { locale, t, pick } = useI18n();
  const fmtNum = (val: string | number) => (locale === "bn" ? toBnDigits(val) : String(val));
  const [discoveryTab, setDiscoveryTab] = useState<"categories" | "property">("categories");
  const [openCatIndex, setOpenCatIndex] = useState<number | null>(null);
  const popularServices = SERVICES.filter((s) => s.popular).slice(0, 6);

  const faqs: FaqItem[] = [
    {
      q: {
        bn: "র‍্যাবিট সার্ভিসে (Rabbit Service) কী কী সেবা পাওয়া যায়?",
        en: "What services does Rabbit Service provide?",
      },
      a: {
        bn: "আমরা আবাসিক, কমার্শিয়াল ও নতুন নির্মিত প্রপার্টির জন্য এসি, ফ্রিজ, ইলেকট্রিক্যাল, প্লাম্বিং, গ্যাস স্টোভ, লক, গ্লাস, স্যানিটারি, ওয়াটার পিউরিফায়ার, ক্লিনিং, রিলোকেশন, পেইন্টিং, ইন্টেরিয়র ও কনস্ট্রাকশন টেকনিক্যাল সেবা প্রদান করি।",
        en: "We provide AC, refrigerator, electrical, plumbing, gas stove, door lock, glass, sanitary, water purifier, cleaning, relocation, painting, interior, and construction-related technical services.",
      },
    },
    {
      q: {
        bn: "৫ দিনের ফ্রি সার্ভিস গ্যারান্টি কীভাবে কাজ করে?",
        en: "How does the 5-Day Free Service Guarantee work?",
      },
      a: SITE_CONFIG.guarantee.summary,
    },
    {
      q: {
        bn: "বুকিং করার পর কীভাবে কাজের অগ্রগতি দেখব?",
        en: "How can I track my booking status after submitting?",
      },
      a: {
        bn: "বুকিং সফল হলে আপনি একটি ইউনিক বুকিং আইডি পাবেন। 'বুকিং ট্র্যাক' পেজে গিয়ে আপনার বুকিং আইডি ও মোবাইল নম্বর দিয়ে রিয়েল-টাইম স্ট্যাটাস টাইমলাইন দেখতে পারবেন।",
        en: "After submitting a booking, you receive a unique Booking ID. Visit the Track Booking page and enter your Booking ID and mobile number to view your status timeline.",
      },
    },
    {
      q: {
        bn: "নতুন নির্মাণাধীন বা কমার্শিয়াল প্রজেক্টের জন্য কি কাজ নেওয়া হয়?",
        en: "Do you handle new construction and commercial property projects?",
      },
      a: {
        bn: "হ্যাঁ, আমাদের 'নিউ কনস্ট্রাকশন ও ইন্সটলেশন' এবং 'প্রপার্টি মেইনটেন্যান্স ও সাপোর্ট' সেগমেন্টের মাধ্যমে সম্পূর্ণ ইলেকট্রিক্যাল, প্লাম্বিং, থাই অ্যালুমিনিয়াম, গ্লাস ও ইন্টেরিয়র ফিনিশিং কাজ করা হয়।",
        en: "Yes. Through our New Construction & Installation and Property Maintenance segments, we handle full building wiring, plumbing, Thai aluminium, glass, and interior finishing.",
      },
    },
    {
      q: {
        bn: "কাজের খরচ কীভাবে নির্ধারণ করা হয়?",
        en: "How is service pricing determined?",
      },
      a: {
        bn: "কাজের ধরন, পরিধি এবং প্রয়োজনীয় যন্ত্রাংশ অনুযায়ী চূড়ান্ত মূল্য নির্ধারিত হয়। কাজ শুরুর আগেই আমাদের টেকনিক্যাল টিম পরিষ্কার ধারণা দিয়ে থাকে।",
        en: "Final pricing depends on work scope, complexity, and required parts/materials. Our operations team communicates clearly before work begins.",
      },
    },
  ];

  const howItWorks = [
    {
      step: "01",
      icon: CalendarCheck,
      title: { bn: "অনলাইনে বুকিং দিন", en: "Submit Request" },
      desc: {
        bn: "৩টি সহজ ধাপে প্রপার্টির ধরন, সার্ভিস ও ঠিকানা জমা দিন।",
        en: "Choose property type, service, and address in 3 quick steps.",
      },
    },
    {
      step: "02",
      icon: ClipboardCheck,
      title: { bn: "টিম পর্যালোচনা", en: "Operations Review" },
      desc: {
        bn: "আমাদের টিম যাচাই করে ইউনিক বুকিং আইডিসহ সময় নিশ্চিত করে।",
        en: "Our team reviews your request and confirms scheduling.",
      },
    },
    {
      step: "03",
      icon: Wrench,
      title: { bn: "দক্ষ কারিগরের সেবা", en: "Expert Execution" },
      desc: {
        bn: "অভিজ্ঞ টেকনিশিয়ান আপনার প্রপার্টিতে গিয়ে কাজ সম্পন্ন করেন।",
        en: "Skilled specialists complete the job cleanly and safely.",
      },
    },
    {
      step: "04",
      icon: ShieldCheck,
      title: { bn: "৫ দিনের গ্যারান্টি", en: "5-Day Guarantee" },
      desc: {
        bn: "একই সমস্যায় শর্তসাপেক্ষে ৫ দিনের ফ্রি লেবার ফলো-আপ সুরক্ষা।",
        en: "Protected by our 5-day labour-only follow-up guarantee.",
      },
    },
  ];

  return (
    <div>
      {/* 1. Full-Bleed Background Hero Banner (No eyebrow badge, single background photo) */}
      <section id="home-hero" className="relative overflow-hidden bg-[#0E1428] py-8 text-white sm:py-24">
        <Image
          src="/images/hero-ac-service.jpg"
          alt="Rabbit Service technician providing home maintenance"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_center] sm:object-center"
        />
        <div
          className="absolute inset-0 bg-linear-to-b from-[#090D1E]/90 via-[#0E1428]/75 to-[#0E1428]/85 sm:bg-linear-to-r sm:from-[#090D1E]/95 sm:via-[#0E1428]/82 sm:to-[#0E1428]/50"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-display text-3xl leading-tight font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.15]">
              {t.home.heroTitle}
            </h1>

            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-200 sm:mt-4 sm:line-clamp-none sm:text-lg">
              {t.home.heroSubtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
              <RabbitButtonLink href="/booking" icon={CalendarCheck}>
                {t.home.heroCtaPrimary}
              </RabbitButtonLink>
              <RabbitButtonLink
                href="/services"
                icon={Wrench}
                variant="outline"
                className="!border-white/25 !bg-white/10 !text-white backdrop-blur-xs hover:!bg-white/20"
              >
                {t.home.viewAllServices}
              </RabbitButtonLink>
            </div>

            <div className="mt-10 hidden max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-6 sm:grid">
              <div>
                <p className="font-display text-2xl font-bold text-violet-300">
                  {fmtNum("21+")}
                </p>
                <p className="text-xs text-slate-300">
                  {pick({ bn: "বিশেষায়িত সার্ভিস", en: "Core Services" })}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-violet-300">
                  {locale === "bn" ? "৫ দিন" : "5 Days"}
                </p>
                <p className="text-xs text-slate-300">
                  {pick({ bn: "ফ্রি সার্ভিস গ্যারান্টি", en: "Service Guarantee" })}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-violet-300">
                  {fmtNum("3")}
                </p>
                <p className="text-xs text-slate-300">
                  {pick({ bn: "প্রপার্টি সেগমেন্ট", en: "Property Segments" })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Filter Bar directly below Hero */}
      <QuickFilterBar />

      {/* 3. Quick Category Icon Strip directly below Filter Bar */}
      <QuickCategoryStrip />

      {/* 4. Trust Highlights Strip */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#5B14E6]/10 text-[#5B14E6] dark:text-violet-300">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[var(--text-primary)]">{t.home.trust1Title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)] sm:text-xs">{t.home.trust1Desc}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#5B14E6]/10 text-[#5B14E6] dark:text-violet-300">
              <Zap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[var(--text-primary)]">{t.home.trust2Title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)] sm:text-xs">{t.home.trust2Desc}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-xs">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#5B14E6]/10 text-[#5B14E6] dark:text-violet-300">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[var(--text-primary)]">{t.home.trust3Title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)] sm:text-xs">{t.home.trust3Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Popular Services Showcase (Full-card clickable layout matching reference) */}
      <section className="bg-[var(--bg-subtle)]/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#5B14E6] uppercase dark:text-violet-300">
                {t.home.popularEyebrow}
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {t.home.popularTitle}
              </h2>
            </div>
            <RabbitButtonLink href="/services" icon={ArrowRight} variant="outline" className="!py-2 !text-xs">
              {t.home.viewAllServices}
            </RabbitButtonLink>
          </div>

          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
            {popularServices.map((service) => (
              <div key={service.slug} className="w-[82vw] shrink-0 snap-center sm:w-auto">
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Compact Tabbed Discovery: Core Categories & Property Types */}
      <section className="bg-[var(--bg-warm)] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#5B14E6] uppercase dark:text-violet-300">
                {discoveryTab === "categories"
                  ? t.home.categoriesEyebrow
                  : t.home.propertySectionEyebrow}
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {discoveryTab === "categories"
                  ? t.home.categoriesTitle
                  : t.home.propertySectionTitle}
              </h2>
            </div>

            <div className="inline-flex rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-1 shadow-xs">
              <button
                type="button"
                onClick={() => setDiscoveryTab("categories")}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  discoveryTab === "categories"
                    ? "bg-[#5B14E6] text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {pick({ bn: "মূল ক্যাটাগরি", en: "Categories" })}
              </button>
              <button
                type="button"
                onClick={() => setDiscoveryTab("property")}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                  discoveryTab === "property"
                    ? "bg-[#5B14E6] text-white"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {pick({ bn: "প্রপার্টির ধরন", en: "Property Types" })}
              </button>
            </div>
          </div>

          {discoveryTab === "property" ? (
            <>
              {/* Mobile compact property rows */}
              <div className="space-y-3 md:hidden">
                {[
                  {
                    type: "residential" as const,
                    icon: Home,
                    image: "/images/hero-ac-service.jpg",
                    desc: {
                      bn: "বাসা, ফ্ল্যাট ও ডুপ্লেক্স প্রপার্টির মেরামত ও রক্ষণাবেক্ষণ।",
                      en: "Repairs, maintenance, and care for apartments and homes.",
                    },
                  },
                  {
                    type: "commercial" as const,
                    icon: Building2,
                    image: "/images/solutions-commercial.jpg",
                    desc: {
                      bn: "অফিস, শোরুম ও কমার্শিয়াল প্রতিষ্ঠানের সম্পূর্ণ টেকনিক্যাল সাপোর্ট।",
                      en: "Full technical support for offices, shops, and commercial buildings.",
                    },
                  },
                  {
                    type: "new-construction" as const,
                    icon: HardHat,
                    image: "/images/service-interior-renovation.jpg",
                    desc: {
                      bn: "নতুন ভবনের ইলেকট্রিক্যাল, প্লাম্বিং, গ্লাস, থাই ও ইন্টেরিয়র কাজ।",
                      en: "Wiring, plumbing, SS/Thai aluminium, glass, and interior finishing.",
                    },
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.type}
                      className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3 shadow-xs"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={item.image}
                          alt={t.propertyTypes[item.type]}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#5B14E6] dark:text-violet-300">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.propertyTypes[item.type]}</span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs text-[var(--text-muted)]">
                          {pick(item.desc)}
                        </p>
                      </div>
                      <RabbitButtonLink
                        href={`/services?property=${item.type}`}
                        icon={ArrowRight}
                        variant="outline"
                        className="min-h-[44px] shrink-0 !rounded-xl !px-3 !py-2 text-xs"
                      >
                        {pick({ bn: "দেখুন", en: "View" })}
                      </RabbitButtonLink>
                    </div>
                  );
                })}
              </div>

              {/* Desktop / Tablet 3-card grid */}
              <div className="hidden gap-6 md:grid md:grid-cols-3">
                {[
                  {
                    type: "residential" as const,
                    icon: Home,
                    image: "/images/hero-ac-service.jpg",
                    desc: {
                      bn: "বাসা, ফ্ল্যাট ও ডুপ্লেক্স প্রপার্টির মেরামত ও রক্ষণাবেক্ষণ।",
                      en: "Repairs, maintenance, and care for apartments and homes.",
                    },
                  },
                  {
                    type: "commercial" as const,
                    icon: Building2,
                    image: "/images/solutions-commercial.jpg",
                    desc: {
                      bn: "অফিস, শোরুম ও কমার্শিয়াল প্রতিষ্ঠানের সম্পূর্ণ টেকনিক্যাল সাপোর্ট।",
                      en: "Full technical support for offices, shops, and commercial buildings.",
                    },
                  },
                  {
                    type: "new-construction" as const,
                    icon: HardHat,
                    image: "/images/service-interior-renovation.jpg",
                    desc: {
                      bn: "নতুন ভবনের ইলেকট্রিক্যাল, প্লাম্বিং, গ্লাস, থাই ও ইন্টেরিয়র কাজ।",
                      en: "Wiring, plumbing, SS/Thai aluminium, glass, and interior finishing.",
                    },
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.type}
                      className="group overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="relative h-44 overflow-hidden">
                        <Image
                          src={item.image}
                          alt={t.propertyTypes[item.type]}
                          width={600}
                          height={360}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#0E1428] backdrop-blur-xs">
                          <Icon className="h-3.5 w-3.5 text-[#5B14E6]" aria-hidden="true" />
                          {item.type.toUpperCase()}
                        </span>
                      </div>
                      <div className="p-5">
                        <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                          {t.propertyTypes[item.type]}
                        </h3>
                        <p className="mt-1.5 text-sm text-[var(--text-muted)]">{pick(item.desc)}</p>
                        <div className="mt-4">
                          <RabbitButtonLink
                            href={`/services?property=${item.type}`}
                            icon={ArrowRight}
                            variant="outline"
                            className="w-full !py-2 !text-xs"
                          >
                            {t.common.viewDetails}
                          </RabbitButtonLink>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              {/* Mobile Accordion (< md) */}
              <div className="space-y-3 md:hidden">
                {SERVICE_CATEGORIES.map((cat, idx) => {
                  const catServices = SERVICES.filter((s) => s.categoryId === cat.id);
                  const isOpen = openCatIndex === idx;
                  return (
                    <div
                      key={cat.id}
                      className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-xs"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenCatIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-3 text-left"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[#5B14E6] dark:text-violet-300">
                            <ServiceIcon name={cat.iconName} className="h-5 w-5" />
                          </div>
                          <span className="truncate font-display text-base font-bold text-[var(--text-primary)]">
                            {pick(cat.title)}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="rounded-full bg-[#0E1428] px-2.5 py-0.5 text-xs font-semibold text-white">
                            {fmtNum(catServices.length)}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-[var(--text-muted)] transition-transform duration-300 ${
                              isOpen ? "rotate-180 text-[#5B14E6]" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="border-t border-[var(--border-color)] px-4 pt-3 pb-4">
                            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
                              {catServices.slice(0, 5).map((s) => (
                                <li key={s.slug} className="flex items-center gap-2">
                                  <CheckCircle2
                                    className="h-4 w-4 shrink-0 text-[#5B14E6] dark:text-violet-400"
                                    aria-hidden="true"
                                  />
                                  <span className="truncate">{pick(s.title)}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="mt-4">
                              <RabbitButtonLink
                                href={`/services?category=${cat.id}`}
                                icon={ArrowRight}
                                className="min-h-[44px] w-full text-sm"
                              >
                                {t.common.viewDetails} ({fmtNum(catServices.length)})
                              </RabbitButtonLink>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop / Tablet 3-card grid (>= md) */}
              <div className="hidden gap-6 md:grid md:grid-cols-3">
                {SERVICE_CATEGORIES.map((cat) => {
                  const catServices = SERVICES.filter((s) => s.categoryId === cat.id);
                  return (
                    <div
                      key={cat.id}
                      className="flex flex-col justify-between rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[#5B14E6] dark:text-violet-300">
                            <ServiceIcon name={cat.iconName} className="h-5 w-5" />
                          </div>
                          <span className="rounded-full bg-[#0E1428] px-3 py-1 text-xs font-semibold text-white">
                            {fmtNum(cat.code)}
                          </span>
                        </div>
                        <h3 className="font-display mt-4 text-xl font-bold text-[var(--text-primary)]">
                          {pick(cat.title)}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#5B14E6] dark:text-violet-300">
                          {pick(cat.subtitle)}
                        </p>
                        <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
                          {catServices.slice(0, 5).map((s) => (
                            <li key={s.slug} className="flex items-center gap-2">
                              <CheckCircle2
                                className="h-4 w-4 shrink-0 text-[#5B14E6] dark:text-violet-400"
                                aria-hidden="true"
                              />
                              <span className="truncate">{pick(s.title)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6">
                        <RabbitButtonLink
                          href={`/services?category=${cat.id}`}
                          icon={ArrowRight}
                          className="w-full !text-xs"
                        >
                          {t.common.viewDetails} ({fmtNum(catServices.length)})
                        </RabbitButtonLink>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
        <SectionCta />
      </section>

      {/* 8. How It Works (Compact 2x2 on mobile) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-6 text-center sm:mb-8">
          <p className="text-xs font-bold tracking-wider text-[#5B14E6] uppercase dark:text-violet-300">
            {t.servicesPage.workProcessTitle}
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {pick({
              bn: "৪টি সহজ ধাপে নির্ভরযোগ্য সার্ভিস",
              en: "Reliable Service in 4 Simple Steps",
            })}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {howItWorks.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5 shadow-xs sm:rounded-3xl sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5B14E6]/10 text-[#5B14E6] sm:h-11 sm:w-11 sm:rounded-2xl dark:text-violet-300">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <span className="font-display text-base font-bold text-[#5B14E6]/40 sm:text-xl dark:text-violet-400/40">
                    {fmtNum(item.step)}
                  </span>
                </div>
                <h3 className="font-display mt-2.5 text-sm font-bold text-[var(--text-primary)] sm:mt-4 sm:text-base">
                  {pick(item.title)}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)] sm:mt-1.5 sm:line-clamp-none sm:text-xs">
                  {pick(item.desc)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Home Team Section */}
      <HomeTeamSection />
      <SectionCta />

      {/* 10. 5-Day Guarantee Spotlight */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[#0E1428] text-white lg:grid-cols-12">
          <div className="p-7 sm:p-10 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-violet-500/20 px-3.5 py-1 text-xs font-semibold text-violet-300">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              {pick(SITE_CONFIG.guarantee.title)}
            </span>
            <h2 className="font-display mt-3 text-2xl font-bold sm:text-3xl">
              {t.home.guaranteeHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {pick(SITE_CONFIG.guarantee.summary)}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <RabbitButtonLink href="/about#guarantee" icon={ShieldCheck}>
                {t.common.learnMore}
              </RabbitButtonLink>
              <RabbitButtonLink href="/track-booking" icon={SearchCheck} variant="outline">
                {t.nav.trackBooking}
              </RabbitButtonLink>
            </div>
          </div>

          <div className="h-64 lg:col-span-5 lg:h-full">
            <Image
              src="/images/service-electrical-plumbing.jpg"
              alt="Rabbit Service technical team working safely"
              width={800}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 11. Interactive Coverage Area + Map Section */}
      <CoverageMapSection />

      {/* 12. Animated FAQ Section */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold tracking-wider text-[#5B14E6] uppercase dark:text-violet-300">
            {t.home.faqEyebrow}
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {t.home.faqTitle}
          </h2>
        </div>

        <FaqAccordion items={faqs} />
      </section>

      {/* 13. Bottom Conversion CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0E1428] bg-linear-to-r from-[#0E1428] via-[#1B143D] to-[#0E1428] px-6 py-12 text-center text-white sm:px-12">
          <p className="text-xs font-semibold tracking-wider text-violet-300 uppercase">
            One Call. Complete Property Solutions.
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
            {t.home.bottomCtaTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            {t.home.bottomCtaSubtitle}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <RabbitButtonLink href="/booking" icon={CalendarCheck}>
              {t.home.heroCtaPrimary}
            </RabbitButtonLink>
            <a href={SITE_CONFIG.contact.phoneHref} className="rabbit-btn-outline text-sm">
              <Phone className="rabbit-btn-icon h-4 w-4 text-[#5B14E6]" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
