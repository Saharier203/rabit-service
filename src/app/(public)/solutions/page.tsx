"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building, CheckCircle2, Home, HardHat, Store, Users } from "lucide-react";
import { SERVICE_CATEGORIES, SERVICES } from "@/config/services";
import { useI18n } from "@/lib/i18n/context";

export default function SolutionsPage() {
  const { t, pick } = useI18n();

  const segments = [
    {
      icon: Home,
      tag: "RESIDENTIAL PROPERTY OWNERS",
      title: { bn: "আবাসিক বাড়ি ও ফ্ল্যাট মালিক", en: "Residential Property Owners" },
      desc: {
        bn: "নিয়মিত মেরামত, এসি/ফ্রিজ সার্ভিসিং, প্লাম্বিং, ইলেকট্রিক্যাল, পেইন্টিং ও ডিপ ক্লিনিং।",
        en: "Routine repairs, AC/fridge servicing, plumbing, electrical, painting, and deep cleaning.",
      },
      href: "/services?property=residential",
    },
    {
      icon: Building,
      tag: "COMMERCIAL PROPERTY OWNERS",
      title: { bn: "কমার্শিয়াল ভবন ও মালিকপক্ষ", en: "Commercial Property Owners" },
      desc: {
        bn: "অফিস স্পেস, ফ্লোর মেইনটেন্যান্স, স্যানিটারি ও এয়ারকন সাপোর্ট এবং রেনোভেশন।",
        en: "Office spaces, floor maintenance, sanitary & HVAC support, and renovation.",
      },
      href: "/services?property=commercial",
    },
    {
      icon: HardHat,
      tag: "NEWLY CONSTRUCTED PROPERTIES",
      title: { bn: "নতুন নির্মাণাধীন ও হ্যান্ডওভার প্রপার্টি", en: "Newly Constructed Properties" },
      desc: {
        bn: "সম্পূর্ণ ইলেকট্রিক্যাল ওয়্যারিং, প্লাম্বিং লাইন, এসএস ও থাই অ্যালুমিনিয়াম, গ্লাস ও ইন্টেরিয়র ফিনিশিং।",
        en: "Complete electrical wiring, plumbing lines, SS & Thai aluminium, glass, and interior finishing.",
      },
      href: "/services?property=new-construction",
    },
    {
      icon: Users,
      tag: "TENANTS",
      title: { bn: "ভাড়াটিয়া ও নতুন বাসায় ওঠা পরিবার", en: "Tenants & Moving Families" },
      desc: {
        bn: "বাসা শিফটিং/রিলোকেশন, লক পরিবর্তন, ফ্ল্যাট-সাইজ ফিটিং, এসি ইন্সটলেশন ও ডিপ ক্লিনিং।",
        en: "Home shifting/relocation, lock replacement, AC installation, and move-in deep cleaning.",
      },
      href: "/services?property=residential",
    },
    {
      icon: Store,
      tag: "OFFICES & BUSINESS ESTABLISHMENTS",
      title: { bn: "অফিস ও ব্যবসায়িক প্রতিষ্ঠান", en: "Offices & Business Establishments" },
      desc: {
        bn: "অফিস রিলোকেশন, গ্লাস পার্টিশন, টেকনিক্যাল সাপোর্ট ও জরুরি কারিগরি রক্ষণাবেক্ষণ।",
        en: "Office relocation, glass partitions, technical support, and urgent maintenance.",
      },
      href: "/services?property=commercial",
    },
  ];

  const businessScope = [
    { bn: "Repairs — জরুরি ও নিয়মিত মেরামত", en: "Repairs — Urgent & routine repairs" },
    { bn: "Maintenance — রুটিন প্রপার্টি রক্ষণাবেক্ষণ", en: "Maintenance — Routine property care" },
    { bn: "New Installations — নতুন যন্ত্রপাতি ও লাইন ইন্সটলেশন", en: "New Installations — Appliances & lines" },
    { bn: "Construction-Related Technical Works — নির্মাণ সম্পর্কিত কারিগরি কাজ", en: "Construction-Related Technical Works" },
    { bn: "Renovation — বাসা ও অফিস রেনোভেশন", en: "Renovation — Home & office remodeling" },
    { bn: "Interior Solutions — ইন্টেরিয়র ডেকোরেশন ও ফিনিশিং", en: "Interior Solutions — Decoration & finishing" },
    { bn: "Cleaning — রেসিডেনশিয়াল ও কমার্শিয়াল ক্লিনিং", en: "Cleaning — Residential & commercial" },
    { bn: "Shifting — হোম ও অফিস রিলোকেশন", en: "Shifting — Home & office relocation" },
    { bn: "Property Support — সমন্বিত প্রপার্টি সাপোর্ট", en: "Property Support — Integrated care" },
  ];

  return (
    <div>
      <section className="bg-[#0E1428] px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-wider text-violet-300 uppercase">
              OUR SOLUTIONS
            </p>
            <h1 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
              Complete Home &amp; Property Solutions
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {pick({
                bn: "Rabbit Service কেবল ছোটখাটো হোম রিপেয়ার সেবা নয়; আমরা আবাসিক, কমার্শিয়াল এবং নতুন নির্মিত প্রপার্টির জন্য সম্পূর্ণ কারিগরি, মেইনটেন্যান্স, ইন্সটলেশন ও রেনোভেশন সলিউশন প্রদান করি।",
                en: "Rabbit Service goes beyond small repairs—we deliver complete technical, maintenance, installation, and renovation solutions for residential, commercial, and newly constructed properties.",
              })}
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-700 shadow-lg lg:col-span-5">
            <Image
              src="/images/solutions-commercial.jpg"
              alt="Commercial and newly constructed property solutions"
              width={800}
              height={500}
              className="h-56 w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Target Segments */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          {pick({ bn: "আমাদের টার্গেট প্রপার্টি ও গ্রাহক", en: "Who We Serve" })}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {segments.map((seg, i) => {
            const Icon = seg.icon;
            return (
              <div
                key={i}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[#5B14E6] dark:text-violet-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-[11px] font-bold tracking-wider text-[#5B14E6] uppercase dark:text-violet-300">
                    {seg.tag}
                  </p>
                  <h3 className="font-display mt-1 text-lg font-bold text-[var(--text-primary)]">
                    {pick(seg.title)}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">{pick(seg.desc)}</p>
                </div>
                <Link
                  href={seg.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B14E6] hover:underline dark:text-violet-300"
                >
                  <span>{t.servicesPage.allTab}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9-Item Business Scope */}
      <section className="bg-[var(--bg-warm)] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            {pick({ bn: "এক ছাদের নিচে আমাদের ৯টি সেবার পরিধি", en: "Our 9-Pillar Service Scope" })}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {businessScope.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 text-sm font-medium text-[var(--text-primary)]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5B14E6] dark:text-violet-400" aria-hidden="true" />
                <span>{pick(item)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Breakdown */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {SERVICE_CATEGORIES.map((cat) => {
            const catServices = SERVICES.filter((s) => s.categoryId === cat.id);
            return (
              <div
                key={cat.id}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-color)] pb-4">
                  <div>
                    <p className="text-xs font-bold text-[#5B14E6] uppercase dark:text-violet-300">
                      CATEGORY {cat.code}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      {pick(cat.title)}
                    </h3>
                  </div>
                  <Link href={`/services?category=${cat.id}`} className="rabbit-btn !py-2 !px-4 text-xs">
                    <span>{t.common.viewDetails}</span>
                    <ArrowRight className="rabbit-btn-icon h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {catServices.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/services/${srv.slug}`}
                      className="flex items-center justify-between rounded-xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[#5B14E6]"
                    >
                      <span className="truncate">{pick(srv.title)}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
