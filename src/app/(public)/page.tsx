"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  Clock,
  Droplets,
  Hammer,
  MessageCircle,
  PaintRoller,
  Phone,
  Search,
  ShieldCheck,
  Snowflake,
  Tag,
  Wrench,
  Zap,
} from "lucide-react";
import { CoverageMapSection } from "@/components/home/CoverageMapSection";
import { RabbitServiceHeroGraphic } from "@/components/home/RabbitServiceHeroGraphic";
import { HomeTeamSection } from "@/components/home/HomeTeamSection";
import { PriceEstimator } from "@/components/home/PriceEstimator";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { toBnDigits } from "@/lib/numerals";
import type { LocalizedText } from "@/types/booking";

const containerClass = "mx-auto w-full max-w-[1180px] px-4 sm:px-6";

// Homepage-only reference values (Figma). Other pages keep their existing config until approved.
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

const GUARANTEE_SUMMARY: LocalizedText = {
  bn: "কাজ শেষ হওয়ার ৭ দিনের মধ্যে একই সমস্যার পুনরাবৃত্তি হলে সার্ভিস চার্জ ছাড়াই মিস্ত্রি পাঠাব।",
  en: "If the same issue recurs within 7 days of service completion, we will send a technician again with no service charge.",
};

function Eyebrow({ text }: { text: string }) {
  return (
    <p className="text-[17px] font-bold tracking-[0.04em] text-orange-500">{text}</p>
  );
}

function SectionTitle({ text }: { text: string }) {
  return (
    <h2 className="font-display mt-1 text-[32px] leading-[38px] font-extrabold text-zinc-900 dark:text-zinc-50 sm:text-[40px] sm:leading-[45px]">
      {text}
    </h2>
  );
}

export default function HomePage() {
  const { locale, t, pick } = useI18n();
  const router = useRouter();
  const fmtNum = (val: string | number) => (locale === "bn" ? toBnDigits(val) : String(val));

  const [quickService, setQuickService] = useState("");
  const [quickArea, setQuickArea] = useState("");

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (quickService) params.set("service", quickService);
    if (quickArea) params.set("area", quickArea);
    const query = params.toString();
    router.push(query ? `/booking?${query}` : "/booking");
  };

  const stats: { icon: typeof Clock; value: LocalizedText; label: LocalizedText }[] = [
    {
      icon: Clock,
      value: { bn: "২", en: "2" },
      label: { bn: "ঘণ্টায় পৌঁছানো", en: "Hours to Reach" },
    },
    {
      icon: ShieldCheck,
      value: { bn: "৭", en: "7" },
      label: { bn: "দিন ফ্রি রি-সার্ভিস", en: "Days Free Re-Service" },
    },
    {
      icon: BadgeCheck,
      value: { bn: "১০০%", en: "100%" },
      label: { bn: "যাচাইকৃত মিস্ত্রি", en: "Verified Technicians" },
    },
    {
      icon: Tag,
      value: { bn: "আগেই", en: "Upfront" },
      label: { bn: "দাম নিশ্চিত", en: "Price Confirmed" },
    },
  ];

  const serviceCards: {
    icon: typeof Zap;
    title: LocalizedText;
    description: LocalizedText;
    priceBdt: number;
    href: string;
  }[] = [
    {
      icon: Zap,
      title: { bn: "ইলেকট্রিক্যাল", en: "Electrical" },
      description: {
        bn: "সুইচ, সকেট, ফ্যান ও ঘরের বৈদ্যুতিক সমস্যার নিরাপদ সমাধান।",
        en: "Safe solutions for switches, sockets, fans, and home electrical problems.",
      },
      priceBdt: 350,
      href: "/services/electrical-servicing",
    },
    {
      icon: Droplets,
      title: { bn: "প্লাম্বিং", en: "Plumbing" },
      description: {
        bn: "পানির লিক, কল, কমোড ও পাইপের সমস্যা দ্রুত ঠিক করা।",
        en: "Fast fixes for water leaks, taps, commodes, and pipe problems.",
      },
      priceBdt: 400,
      href: "/services/plumbing-water-line-repair",
    },
    {
      icon: PaintRoller,
      title: { bn: "রং ও পেইন্টিং", en: "Painting" },
      description: {
        bn: "ঘর, দেয়াল ও ফার্নিচারে পরিপাটি ও টেকসই রঙের কাজ।",
        en: "Neat, durable painting for rooms, walls, and furniture.",
      },
      priceBdt: 800,
      href: "/services/interior-exterior-wall-painting",
    },
    {
      icon: Snowflake,
      title: { bn: "এসি সার্ভিস", en: "AC Service" },
      description: {
        bn: "এসি পরিষ্কার, গ্যাস পরীক্ষা, পানি পড়া ও কুলিং সমস্যার সমাধান।",
        en: "AC cleaning, gas check, water dripping, and cooling solutions.",
      },
      priceBdt: 700,
      href: "/services/ac-servicing-repair",
    },
    {
      icon: Hammer,
      title: { bn: "কাঠ ও ফার্নিচার", en: "Wood & Furniture" },
      description: {
        bn: "দরজা, আলমারি, খাট ও কাঠের আসবাব যত্নে মেরামত।",
        en: "Careful repair of doors, wardrobes, beds, and wooden furniture.",
      },
      priceBdt: 500,
      href: "/services/general-repairs-property-maintenance",
    },
    {
      icon: Wrench,
      title: { bn: "ইনস্টলেশন", en: "Installation" },
      description: {
        bn: "টিভি, পর্দা, সিসিটিভি ও গিজার সঠিকভাবে বসানো।",
        en: "Proper fitting of TVs, curtains, CCTV, and geysers.",
      },
      priceBdt: 450,
      href: "/services?category=new-construction-installation",
    },
  ];

  const steps: { num: LocalizedText; title: LocalizedText; description: LocalizedText }[] = [
    {
      num: { bn: "০১", en: "01" },
      title: { bn: "সার্ভিস বেছে নিন", en: "Choose a Service" },
      description: {
        bn: "ফোনে বা অনলাইনে সমস্যাটি জানান।",
        en: "Tell us the problem by phone or online.",
      },
    },
    {
      num: { bn: "০২", en: "02" },
      title: { bn: "দাম বুঝে নিন", en: "Understand the Price" },
      description: {
        bn: "সম্ভাব্য খরচ আগেই জেনে নিন।",
        en: "Know the estimated cost beforehand.",
      },
    },
    {
      num: { bn: "০৩", en: "03" },
      title: { bn: "মিস্ত্রি পৌঁছাবে", en: "Technician Arrives" },
      description: {
        bn: "যাচাইকৃত মিস্ত্রি ২ ঘণ্টায় আসবেন।",
        en: "A verified technician will arrive within 2 hours.",
      },
    },
    {
      num: { bn: "০৪", en: "04" },
      title: { bn: "কাজ বুঝে নিন", en: "Receive the Work" },
      description: {
        bn: "কাজ শেষে পেমেন্ট ও ৭ দিনের নিশ্চয়তা।",
        en: "Pay after completion, with a 7-day guarantee.",
      },
    },
  ];

  const faqs: FaqItem[] = [
    {
      q: { bn: "কত দ্রুত মিস্ত্রি পৌঁছাবে?", en: "How quickly will the technician arrive?" },
      a: {
        bn: "ঢাকার তালিকাভুক্ত এলাকায় বুকিং নিশ্চিত হওয়ার পর সাধারণত ২ ঘণ্টার মধ্যে পৌঁছানোর চেষ্টা করি।",
        en: "In listed Dhaka areas, after your booking is confirmed we generally try to reach you within 2 hours.",
      },
    },
    {
      q: { bn: "দাম কীভাবে নির্ধারণ হয়?", en: "How is the price determined?" },
      a: {
        bn: "সার্ভিসের ধরন ও কাজের পরিধি অনুযায়ী আনুমানিক দাম আগেই জানানো হয়। মিস্ত্রি কাজ দেখে চূড়ান্ত দাম নিশ্চিত করেন; কোনো বাড়তি খরচ থাকলে কাজ শুরুর আগেই জানানো হয়।",
        en: "An estimated price is shared upfront based on the service type and scope of work. The technician confirms the final price after inspecting the job, and any extra cost is told before work begins.",
      },
    },
    {
      q: { bn: "৭ দিনের গ্যারান্টি কীভাবে পাব?", en: "How do I get the 7-day guarantee?" },
      a: GUARANTEE_SUMMARY,
    },
    {
      q: { bn: "মিস্ত্রি নিরাপদ ও যাচাইকৃত?", en: "Are technicians safe and verified?" },
      a: {
        bn: "হ্যাঁ। প্রতিটি মিস্ত্রির পরিচয় ও NID যাচাই করা হয়। প্রোফাইলে যাচাইকৃত ব্যাজ দেখে নিশ্চিত হতে পারবেন।",
        en: "Yes. Every technician's identity and NID are verified. You can confirm this from the verified badge on their profile.",
      },
    },
    {
      q: { bn: "কোন মাধ্যমে পেমেন্ট করা যায়?", en: "How can I pay?" },
      a: {
        bn: "কাজ সম্পন্ন হওয়ার পর পেমেন্ট করা যাবে। পেমেন্টের বিস্তারিত বুকিংয়ের সময় আমাদের টিম নিশ্চিত করবে।",
        en: "Payment is made after the work is completed. Our team will confirm the payment details during booking.",
      },
    },
    {
      q: { bn: "যন্ত্রাংশের দাম কি অন্তর্ভুক্ত?", en: "Are parts included in the price?" },
      a: {
        bn: "সাধারণত সার্ভিস চার্জে যন্ত্রাংশের দাম অন্তর্ভুক্ত থাকে না। প্রয়োজনীয় যন্ত্রাংশের দাম কাজ শুরুর আগেই আলাদাভাবে জানানো হয়।",
        en: "Generally, parts are not included in the service charge. Any required parts cost is communicated separately before work begins.",
      },
    },
    {
      q: { bn: "কাজ বাতিল করতে পারব?", en: "Can I cancel the service?" },
      a: {
        bn: "হ্যাঁ, মিস্ত্রি পৌঁছানোর আগে ফোন করে বুকিং বাতিল করা যাবে।",
        en: "Yes, you can cancel your booking by phone before the technician arrives.",
      },
    },
    {
      q: { bn: "জরুরি সেবা রাতে পাওয়া যায়?", en: "Is emergency service available at night?" },
      a: {
        bn: "আমাদের সেবা প্রতিদিন সকাল ৮টা থেকে রাত ১০টা পর্যন্ত। জরুরি প্রয়োজনে এই সময়ের মধ্যে কল করুন।",
        en: "Our service is available daily from 8 AM to 10 PM. For emergencies, please call within these hours.",
      },
    },
  ];

  return (
    <div className="bg-white dark:bg-zinc-900">
      {/* ============ HERO ============ */}
      <section id="home-hero" className="hero-bg relative">
        <div className={`${containerClass} grid gap-8 pt-16 pb-14 sm:gap-10 lg:grid-cols-2 lg:items-center lg:pb-[190px]`}>
          <div>
            <p className="text-base leading-7 font-bold tracking-wide text-orange-500">
              {pick({ bn: "ঢাকায় বিশ্বস্ত হোম সার্ভিস", en: "Trusted Home Service in Dhaka" })}
            </p>
            <h1 className="font-display mt-3 max-w-[570px] text-4xl leading-[44px] font-extrabold text-zinc-900 dark:text-zinc-50 sm:leading-[58.24px] md:text-5xl">
              {locale === "bn" ? (
                <>
                  মাত্র <span className="text-orange-500">২ ঘণ্টায়</span> আপনার দরজায় দক্ষ মিস্ত্রি
                </>
              ) : (
                <>
                  A skilled technician at your door in just{" "}
                  <span className="text-orange-500">2 hours</span>
                </>
              )}
            </h1>
            <p className="mt-4 max-w-[620px] text-base leading-7 text-gray-600 dark:text-zinc-400 sm:text-lg sm:leading-8">
              {pick({
                bn: "ইলেকট্রিক্যাল থেকে এসি, প্লাম্বিং থেকে ইনস্টলেশন—যাচাইকৃত মিস্ত্রি, স্বচ্ছ দাম ও ৭ দিনের নিশ্চয়তা।",
                en: "From electrical to AC, plumbing to installation—verified technicians, transparent pricing, and a 7-day guarantee.",
              })}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-base leading-7 font-semibold text-white transition-colors hover:bg-orange-600 sm:w-auto"
              >
                <Phone className="size-6" aria-hidden="true" />
                {pick({ bn: "এখনই কল করুন", en: "Call Now" })}
              </a>
              <Link
                href="/booking"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-cyan-900 px-5 py-2.5 text-base leading-7 font-semibold text-white transition-colors hover:bg-cyan-950 sm:w-auto"
              >
                {pick({ bn: "অনলাইনে বুক করুন", en: "Book Online" })}
                <ArrowRight className="size-6" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2 text-base leading-6 font-semibold text-cyan-900 dark:text-sky-100">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                {pick({ bn: "NID যাচাইকৃত মিস্ত্রি", en: "NID-Verified Technicians" })}
              </span>
              <span aria-hidden="true" className="mx-2 h-5 w-px bg-stone-200" />
              <span className="inline-flex items-center gap-2">
                <Clock className="h-6 w-6" aria-hidden="true" />
                {pick({ bn: "প্রতিদিন সকাল ৮টা–রাত ১০টা", en: "Every day 8 AM–10 PM" })}
              </span>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[420px] lg:mx-0">
            <RabbitServiceHeroGraphic hoursLabel={locale === "bn" ? "২ ঘণ্টা" : "2 Hours"} />
          </div>
        </div>

        {/* Quick booking card — overlaps hero bottom on desktop */}
        <div className="relative z-10 mx-auto w-full max-w-[1180px] px-4 pb-14 sm:px-6 lg:absolute lg:inset-x-0 lg:bottom-[-64px] lg:pb-0">
          <form
            onSubmit={handleQuickSearch}
            className="flex w-full flex-col gap-4 rounded-2xl bg-cyan-900 px-6 py-5 shadow-[0_16px_40px_rgba(15,76,92,0.08)] lg:flex-row lg:items-center"
          >
            <div className="shrink-0">
              <p className="text-xs leading-5 text-sky-100">
                {pick({ bn: "দ্রুত বুকিং", en: "Quick Booking" })}
              </p>
              <p className="text-base leading-7 font-bold whitespace-nowrap text-white">
                {pick({ bn: "কী কাজ দরকার?", en: "What work do you need?" })}
              </p>
            </div>

            <div className="relative flex-1">
              <select
                value={quickService}
                onChange={(e) => setQuickService(e.target.value)}
                aria-label={pick({ bn: "সার্ভিস বেছে নিন", en: "Select a service" })}
                className="h-14 w-full appearance-none rounded-xl border border-stone-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-[18px] pr-10 text-[17px] text-zinc-900 dark:text-zinc-50 outline-none focus:border-orange-500"
              >
                <option value="">
                  {pick({ bn: "সার্ভিস বেছে নিন", en: "Select a service" })}
                </option>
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

            <div className="relative flex-1">
              <select
                value={quickArea}
                onChange={(e) => setQuickArea(e.target.value)}
                aria-label={pick({ bn: "এলাকা বেছে নিন", en: "Select an area" })}
                className="h-14 w-full appearance-none rounded-xl border border-stone-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-[18px] pr-10 text-[17px] text-zinc-900 dark:text-zinc-50 outline-none focus:border-orange-500"
              >
                <option value="">
                  {pick({ bn: "এলাকা বেছে নিন", en: "Select an area" })}
                </option>
                {REF_AREAS.map((area) => (
                  <option key={area.en} value={area.en}>
                    {pick(area)}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute top-1/2 right-3.5 h-5 w-5 -translate-y-1/2 text-zinc-900 dark:text-zinc-50"
                aria-hidden="true"
              />
            </div>

            <button
              type="submit"
              className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-2.5 text-base leading-7 font-semibold text-white transition-colors hover:bg-orange-600 lg:min-h-14 lg:w-auto"
            >
              <Search className="h-[18px] w-[18px]" aria-hidden="true" />
              {pick({ bn: "মিস্ত্রি খুঁজুন", en: "Find a Technician" })}
            </button>
          </form>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="bg-white dark:bg-zinc-900 pt-12 pb-[38px] lg:pt-[150px]">
        <div className={containerClass}>
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className={`px-4 py-[5px] sm:px-6 ${
                    i < stats.length - 1 ? "border-r border-stone-200 dark:border-white/10" : ""
                  } ${i === 1 ? "border-r-0 lg:border-r" : ""} ${i === 2 ? "border-r border-stone-200 dark:border-white/10" : ""}`}
                >
                  <Icon className="h-6 w-6 text-orange-500" aria-hidden="true" />
                  <p className="font-display mt-2 text-2xl leading-6 font-bold text-zinc-900 dark:text-zinc-50">
                    {pick(stat.value)}
                  </p>
                  <p className="mt-1 text-sm leading-[23px] text-gray-600 dark:text-zinc-400">{pick(stat.label)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="bg-white dark:bg-zinc-900 py-16 lg:py-20">
        <div className={containerClass}>
          <Eyebrow text={pick({ bn: "আমাদের সার্ভিস", en: "Our Services" })} />
          <SectionTitle text={pick({ bn: "ঘরের সব কাজ, এক ঠিকানায়", en: "All Home Work, One Address" })} />
          <p className="mt-4 max-w-[680px] text-lg leading-[30px] text-gray-600 dark:text-zinc-400">
            {pick({
              bn: "প্রতিটি কাজে অভিজ্ঞ ও পরিচয় যাচাইকৃত মিস্ত্রি পাঠানো হয়।",
              en: "Experienced, identity-verified technicians are sent for every job.",
            })}
          </p>

          <div className="mt-[42px] grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.href + card.priceBdt}
                  className="flex flex-col rounded-[18px] border border-stone-200 dark:border-white/10 bg-white dark:bg-zinc-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(15,76,92,0.10)]"
                >
                  <div className="flex h-[50px] w-[50px] items-center justify-center rounded-[14px] bg-red-100/80 dark:bg-orange-500/15">
                    <Icon className="h-6 w-6 text-orange-500" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-4 text-[22px] leading-[25px] font-bold text-zinc-900 dark:text-zinc-50">
                    {pick(card.title)}
                  </h3>
                  <p className="mt-2 flex-1 text-[17px] leading-[28px] text-gray-600 dark:text-zinc-400">
                    {pick(card.description)}
                  </p>
                  <p className="mt-4 text-[17px] leading-[28px] font-bold text-orange-500">
                    {locale === "bn"
                      ? `শুরু ৳${fmtNum(card.priceBdt)} থেকে`
                      : `From ৳${fmtNum(card.priceBdt)}`}
                  </p>
                  <Link
                    href={card.href}
                    className="mt-1 inline-flex items-center gap-1.5 text-[17px] font-bold text-orange-500 hover:underline"
                  >
                    {pick({ bn: "বিস্তারিত দেখুন", en: "View Details" })}
                    <ArrowRight className="h-[17px] w-[17px]" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="bg-orange-50/80 dark:bg-white/5 py-16 lg:py-20">
        <div className={containerClass}>
          <Eyebrow text={pick({ bn: "কীভাবে কাজ হয়", en: "How It Works" })} />
          <SectionTitle text={pick({ bn: "চার ধাপে নিশ্চিন্ত সমাধান", en: "Peace of Mind in Four Steps" })} />

          <div className="relative mt-[42px]">
            <div
              aria-hidden="true"
              className="absolute top-7 right-[12%] left-[12%] hidden h-[3px] bg-[linear-gradient(90deg,var(--color-orange-500)_0%,var(--color-red-100)_100%)] lg:block"
            />
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={pick(step.num)}>
                  <div className="font-display relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-lg font-bold text-white">
                    {pick(step.num)}
                  </div>
                  <h3 className="font-display mt-[22px] text-[22px] leading-[25px] font-bold text-zinc-900 dark:text-zinc-50">
                    {pick(step.title)}
                  </h3>
                  <p className="mt-2 text-[17px] leading-[28px] text-gray-600 dark:text-zinc-400">
                    {pick(step.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ 7-DAY GUARANTEE ============ */}
      <section className="bg-cyan-900 py-16 lg:py-20">
        <div className={containerClass}>
          <p className="font-display text-[120px] leading-[120px] font-extrabold text-orange-500">
            {locale === "bn" ? "৭" : "7"}
          </p>
          <p className="mt-4 text-[17px] font-bold text-red-100">
            {pick({ bn: "দিনের সার্ভিস নিশ্চয়তা", en: "Service Guarantee" })}
          </p>
          <h2 className="font-display mt-1 max-w-[900px] text-[32px] leading-[38px] font-extrabold text-white sm:text-[40px] sm:leading-[45px]">
            {pick({
              bn: "একই সমস্যা হলে আবার ঠিক করব—ফ্রি",
              en: "Same issue again? We fix it free.",
            })}
          </h2>
          <p className="mt-4 max-w-[910px] text-[17px] leading-[28px] text-sky-100">
            {pick(GUARANTEE_SUMMARY)}
          </p>
          <Link
            href="/about#guarantee"
            className="mt-7 inline-flex min-h-[46px] items-center justify-center rounded-xl bg-white dark:bg-zinc-900 px-5 py-2.5 text-[17px] font-semibold text-cyan-900 dark:text-sky-100 transition-colors hover:bg-orange-50/80 dark:hover:bg-white/10"
          >
            {pick({ bn: "পূর্ণ শর্ত দেখুন", en: "View Full Terms" })}
          </Link>
        </div>
      </section>

      {/* ============ PRICE ESTIMATOR ============ */}
      <section className="bg-white dark:bg-zinc-900 py-16 lg:py-20">
        <div className={containerClass}>
          <PriceEstimator />
        </div>
      </section>

      {/* ============ TEAM ============ */}
      <HomeTeamSection />

      {/* ============ COVERAGE ============ */}
      <CoverageMapSection />

      {/* ============ REVIEWS (placeholder per reference) ============ */}
      <section className="bg-orange-50/80 dark:bg-white/5 py-16 lg:py-20">
        <div className={containerClass}>
          <Eyebrow text={pick({ bn: "গ্রাহকের কথা", en: "Customer Words" })} />
          <SectionTitle
            text={pick({
              bn: "আসল গ্রাহকদের মতামত শীঘ্রই যুক্ত হবে",
              en: "Real customer reviews coming soon",
            })}
          />
          <p className="mt-4 max-w-[980px] text-[17px] leading-[28px] text-gray-600 dark:text-zinc-400">
            {pick({
              bn: "আমরা কোনো ভুয়া রিভিউ প্রকাশ করি না। সেবা নিয়ে থাকলে আপনার সত্য অভিজ্ঞতা আমাদের জানান।",
              en: "We don't publish fake reviews. If you've taken our service, share your real experience with us.",
            })}
          </p>
          <Link
            href="/contact"
            className="mt-7 inline-flex min-h-[46px] items-center justify-center rounded-xl bg-cyan-900 px-5 py-2.5 text-[17px] font-semibold text-white transition-colors hover:bg-cyan-950"
          >
            {pick({ bn: "আপনার মতামত দিন", en: "Share Your Experience" })}
          </Link>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="bg-white dark:bg-zinc-900 py-16 lg:py-20">
        <div className={containerClass}>
          <Eyebrow text={t.home.faqEyebrow} />
          <SectionTitle text={t.home.faqTitle} />
          <div className="mt-[42px] w-full max-w-[672px]">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* ============ BOTTOM CTA ============ */}
      <section className="bg-orange-500 py-12">
        <div className={`${containerClass} flex flex-col gap-6 lg:flex-row lg:items-center`}>
          <div className="flex-1">
            <h2 className="font-display text-[32px] leading-[38px] font-extrabold text-white sm:text-[40px] sm:leading-[45px]">
              {pick({
                bn: "সমস্যা যত ছোটই হোক, এখনই কল করুন",
                en: "No matter how small the problem, call now",
              })}
            </h2>
            <p className="mt-3 text-[17px] leading-[28px] text-red-100">
              {pick({
                bn: "সঠিক সময়ে ছোট মেরামত আপনাকে বড় খরচ থেকে বাঁচাতে পারে।",
                en: "A small repair at the right time can save you a big expense.",
              })}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex min-h-[46px] items-center justify-center gap-[9px] rounded-xl bg-white dark:bg-zinc-900 px-5 py-2.5 text-[17px] font-semibold text-cyan-900 dark:text-sky-100 transition-colors hover:bg-orange-50/80 dark:hover:bg-white/10"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {pick({ bn: "কল করুন", en: "Call Now" })}
            </a>
            <a
              href={SITE_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-[9px] rounded-xl bg-cyan-900 px-5 py-2.5 text-[17px] font-semibold text-white transition-colors hover:bg-cyan-950"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {pick({ bn: "হোয়াটসঅ্যাপ", en: "WhatsApp" })}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
