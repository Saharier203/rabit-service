"use client";

import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  HardHat,
  Home,
  MapPin,
  Phone,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { RabbitButtonLink } from "@/components/ui/RabbitButton";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SERVICE_CATEGORIES, SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";

export default function HomePage() {
  const { t, pick } = useI18n();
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
        bn: "নতুন নির্মাণাধীন বা কমার্শিয়াল প্রজেক্টের জন্য কি কাজ নেওয়া হয়?",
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
        bn: "কাজের ধরন, পরিধি এবং প্রয়োজনীয় যন্ত্রাংশ অনুযায়ী চূড়ান্ত মূল্য নির্ধারিত হয়। কাজ শুরুর আগেই আমাদের টেকনিক্যাল টিম পরিষ্কার ধারণা দিয়ে থাকে।",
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
        bn: "আমাদের টিম যাচাই করে ইউনিক বুকিং আইডিসহ সময় নিশ্চিত করে।",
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
        bn: "একই সমস্যায় শর্তসাপেক্ষে ৫ দিনের ফ্রি লেবার ফলো-আপ সুরক্ষা।",
        en: "Protected by our 5-day labour-only follow-up guarantee.",
      },
    },
  ];

  const whyChooseItems = [
    {
      title: { bn: "সকল সমাধান এক ছাদের নিচে", en: "Comprehensive Solutions" },
      desc: {
        bn: "দৈনন্দিন মেরামত থেকে শুরু করে নতুন ইন্সটলেশন, রেনোভেশন ও কনস্ট্রাকশন টেকনিক্যাল কাজ—সব একসাথে।",
        en: "From everyday maintenance and repairs to new installations, renovation, and construction works.",
      },
    },
    {
      title: { bn: "দক্ষ ও অভিজ্ঞ কারিগর", en: "Skilled Professionals" },
      desc: {
        bn: "মানসম্মত কাজ ও বিস্তারিত মনোযোগে প্রতিশ্রুতিবদ্ধ অভিজ্ঞ টেকনিশিয়ান টিম।",
        en: "Qualified service personnel committed to quality workmanship and attention to detail.",
      },
    },
    {
      title: { bn: "দ্রুত সাড়া ও সমন্বয়", en: "Prompt Response" },
      desc: {
        bn: "আপনার প্রপার্টির প্রয়োজনে দ্রুত যোগাযোগ ও সময়মতো সার্ভিস ব্যবস্থা।",
        en: "Responsive support and timely service arrangements for your property needs.",
      },
    },
    {
      title: { bn: "স্বচ্ছ যোগাযোগ", en: "Clear Communication" },
      desc: {
        bn: "সার্ভিসের প্রতিটি ধাপে স্পষ্ট আপডেট ও প্রয়োজনীয় দিকনির্দেশনা।",
        en: "Transparent updates and clear guidance throughout every stage of the service.",
      },
    },
  ];

  return (
    <div>
      {/* 1. Modern Editorial Bento Hero with Real Photography */}
      <section className="relative overflow-hidden bg-linear-to-br from-[#F6F1FF] via-[#FDFAF6] to-[#FAF1E4] py-14 sm:py-20 dark:from-[#16122B] dark:via-[#0C0B16] dark:to-[#18132B]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#5B14E6]/25 bg-[#5B14E6]/10 px-4 py-1.5 text-xs font-semibold text-[#5B14E6] dark:border-violet-400/30 dark:bg-violet-500/15 dark:text-violet-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t.home.eyebrow}
            </span>

            <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl sm:leading-[1.12]">
              {t.home.heroTitle}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {t.home.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <RabbitButtonLink href="/booking" icon={CalendarCheck}>
                {t.home.heroCtaPrimary}
              </RabbitButtonLink>
              <RabbitButtonLink href="/services" icon={Wrench} variant="outline">
                {t.home.viewAllServices}
              </RabbitButtonLink>
            </div>

            {/* Compact Trust Metrics */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--border-color)] pt-6">
              <div>
                <p className="font-display text-2xl font-bold text-[#5B14E6] dark:text-violet-300">
                  21+
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {pick({ bn: "বিশেষায়িত সার্ভিস", en: "Core Services" })}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#5B14E6] dark:text-violet-300">
                  5 Days
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {pick({ bn: "ফ্রি সার্ভিস গ্যারান্টি", en: "Service Guarantee" })}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#5B14E6] dark:text-violet-300">
                  3
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  {pick({ bn: "প্রপার্টি সেগমেন্ট", en: "Property Segments" })}
                </p>
              </div>
            </div>
          </div>

          {/* Right Bento Photo Collage */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-3.5">
              <div className="col-span-12 overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-xl">
                <Image
                  src="/images/hero-ac-service.jpg"
                  alt="Rabbit Service technician inspecting modern split air conditioner"
                  width={1200}
                  height={675}
                  priority
                  className="h-60 w-full object-cover sm:h-72"
                />
              </div>
              <div className="col-span-6 overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-md">
                <Image
                  src="/images/service-electrical-plumbing.jpg"
                  alt="Electrical and plumbing technical specialists"
                  width={600}
                  height={400}
                  className="h-36 w-full object-cover sm:h-40"
                />
              </div>
              <div className="col-span-6 overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-md">
                <Image
                  src="/images/service-interior-renovation.jpg"
                  alt="Modern interior painting and renovation"
                  width={600}
                  height={400}
                  className="h-36 w-full object-cover sm:h-40"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Highlights Strip */}
      <section className="border-y border-[var(--border-color)] bg-[var(--bg-surface)] py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#5B14E6]/10 text-[#5B14E6] dark:text-violet-300">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[var(--text-primary)]">{t.home.trust1Title}</h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{t.home.trust1Desc}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#5B14E6]/10 text-[#5B14E6] dark:text-violet-300">
              <Zap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[var(--text-primary)]">{t.home.trust2Title}</h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{t.home.trust2Desc}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#5B14E6]/10 text-[#5B14E6] dark:text-violet-300">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[var(--text-primary)]">{t.home.trust3Title}</h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{t.home.trust3Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Property Types Showcase with Editorial Photos */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#5B14E6] uppercase dark:text-violet-300">
              {t.home.propertySectionEyebrow}
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {t.home.propertySectionTitle}
            </h2>
          </div>
          <RabbitButtonLink href="/solutions" icon={Building2} variant="outline" className="!py-2 !text-xs">
            {t.nav.solutions}
          </RabbitButtonLink>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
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
      </section>

      {/* 4. How It Works (4-Step Process) */}
      <section className="bg-[var(--bg-warm)] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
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

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#5B14E6]/10 text-[#5B14E6] dark:text-violet-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-xl font-bold text-[#5B14E6]/35 dark:text-violet-400/40">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-base font-bold text-[var(--text-primary)]">
                    {pick(item.title)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {pick(item.desc)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Core Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-bold tracking-wider text-[#5B14E6] uppercase dark:text-violet-300">
            {t.home.categoriesEyebrow}
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {t.home.categoriesTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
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
                      {cat.code}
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
                    {t.common.viewDetails} ({catServices.length})
                  </RabbitButtonLink>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Popular Services */}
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

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popularServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. 5-Day Guarantee Spotlight with Photo */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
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

      {/* 8. Why Choose Rabbit Service */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {t.home.whyChooseTitle}
          </h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">{t.home.whyChooseSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseItems.map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#5B14E6]/10 text-xs font-bold text-[#5B14E6] dark:text-violet-300">
                0{idx + 1}
              </span>
              <h3 className="font-display mt-3.5 text-base font-bold text-[var(--text-primary)]">
                {pick(item.title)}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-muted)]">{pick(item.desc)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Coverage Areas (Demo) */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#5B14E6] uppercase dark:text-violet-300">
                {t.home.coverageEyebrow}
              </p>
              <h2 className="font-display mt-1 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {t.home.coverageTitle}
              </h2>
            </div>
            <RabbitButtonLink href="/booking" icon={MapPin} className="!py-2.5 !text-xs">
              {t.home.heroCtaPrimary}
            </RabbitButtonLink>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {SITE_CONFIG.contact.coverageAreas.map((area, i) => (
              <span
                key={i}
                className="rounded-full border border-[var(--border-color)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
              >
                {pick(area)}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Animated FAQ Section (Adapted from faq.html) */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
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

      {/* 11. Bottom Conversion CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-linear-to-r from-[#0E1428] via-[#1B143D] to-[#0E1428] px-6 py-12 text-center text-white sm:px-12">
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
