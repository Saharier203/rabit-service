"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, CalendarCheck, Mail, MessageCircle, Phone, Rabbit } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { toBnDigits } from "@/lib/numerals";

export function Footer() {
  const pathname = usePathname();
  const { locale, t, pick } = useI18n();
  const fmtNum = (val: string | number) => (locale === "bn" ? toBnDigits(val) : String(val));
  const hideMobileStickyBar = pathname === "/booking" || pathname === "/track-booking";
  const [showMobileBar, setShowMobileBar] = useState(pathname !== "/" && !hideMobileStickyBar);

  useEffect(() => {
    if (hideMobileStickyBar) {
      setShowMobileBar(false);
      return;
    }
    if (pathname !== "/") {
      setShowMobileBar(true);
      return;
    }

    const hero = document.getElementById("home-hero");
    if (!hero || typeof IntersectionObserver === "undefined") {
      const onScroll = () => setShowMobileBar(window.scrollY > 360);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    setShowMobileBar(false);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setShowMobileBar(!entries[0].isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, [pathname, hideMobileStickyBar]);

  const serviceLinks = [
    { label: { bn: "ইলেকট্রিক্যাল", en: "Electrical" }, href: "/services/electrical-servicing" },
    { label: { bn: "প্লাম্বিং", en: "Plumbing" }, href: "/services/plumbing-water-line-repair" },
    { label: { bn: "রং ও পেইন্টিং", en: "Painting" }, href: "/services/interior-exterior-wall-painting" },
    { label: { bn: "এসি সার্ভিস", en: "AC Service" }, href: "/services/ac-servicing-repair" },
  ];

  const quickLinks = [
    { label: { bn: "আমাদের টিম", en: "Our Team" }, href: "/team" },
    { label: { bn: "বুকিং ট্র্যাক", en: "Track Booking" }, href: "/track-booking" },
    { label: { bn: "গ্যারান্টির শর্ত", en: "Guarantee Terms" }, href: "/about#guarantee" },
    { label: { bn: "অ্যাডমিন", en: "Admin" }, href: "/admin" },
  ];

  const linkClass =
    "text-[15px] leading-[26px] text-white/70 transition-colors hover:text-emerald-300";

  return (
    <>
      {/* Dark CTA banner */}
      <div className="bg-white dark:bg-zinc-950">
        <div className="mx-auto w-full max-w-[1200px] px-4 pt-16 pb-16 sm:px-6 md:pt-24 md:pb-24">
          <div className="hero-bg relative overflow-hidden rounded-3xl px-7 py-12 shadow-[0_24px_56px_rgba(36,20,94,0.25)] sm:px-10 lg:flex lg:items-center lg:gap-10">
            <div className="relative flex-1">
              <h2 className="font-display max-w-[620px] text-[30px] leading-[38px] font-extrabold text-white sm:text-[38px] sm:leading-[44px]">
                {pick({
                  bn: "সমস্যা যত ছোটই হোক, এখনই বুক করুন",
                  en: "No matter how small the problem, book now",
                })}
              </h2>
              <p className="mt-3 max-w-[560px] text-[17px] leading-[28px] text-white/75">
                {pick({
                  bn: "সঠিক সময়ে ছোট মেরামত আপনাকে বড় খরচ থেকে বাঁচাতে পারে। যাচাইকৃত মিস্ত্রি পৌঁছাবে মাত্র ২ ঘণ্টায়।",
                  en: "A small repair at the right time can save you a big expense. A verified technician can reach you in just 2 hours.",
                })}
              </p>
            </div>
            <div className="relative mt-8 flex flex-wrap items-center gap-3 lg:mt-0">
              <Link
                href="/booking"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-[var(--accent-cta)] px-6 py-3 text-base font-bold text-white shadow-[0_12px_28px_rgba(16,185,129,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-cta-hover)]"
              >
                {t.nav.bookNow}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-6 py-3 text-base font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {pick({ bn: "কল করুন", en: "Call Now" })}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Structured footer */}
      <footer className="bg-[var(--bg-dark)] text-white/70">
        <div className="mx-auto w-full max-w-[1200px] px-4 pt-14 pb-10 sm:px-6">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[var(--accent-badge)] to-[var(--bg-hero)] shadow-[0_8px_20px_rgba(91,52,229,0.4)]">
                  <Rabbit className="h-6 w-6 text-white" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <span className="font-display block text-[21px] leading-[23px] font-extrabold text-white">
                    Rabbit Service
                  </span>
                  <span className="block text-xs text-white/60">
                    {pick({ bn: "ঢাকার দ্রুত হোম সার্ভিস", en: "Fast Home Service in Dhaka" })}
                  </span>
                </div>
              </div>
              <p className="mt-5 max-w-[340px] text-[15px] leading-[26px] text-white/70">
                {pick({
                  bn: "খরগোশের মতো দ্রুত, কাজে দায়িত্বশীল। ঢাকায় যাচাইকৃত মিস্ত্রির নির্ভরযোগ্য হোম সার্ভিস।",
                  en: "Fast as a rabbit, responsible at work. Dhaka's trusted home service with verified technicians.",
                })}
              </p>
              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={pick({ bn: "হোয়াটসঅ্যাপে যোগাযোগ করুন", en: "Chat on WhatsApp" })}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-cta)]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  aria-label={pick({ bn: "ইমেইল করুন", en: "Email us" })}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-cta)]"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  aria-label={pick({ bn: "কল করুন", en: "Call us" })}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-cta)]"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-display mb-4 text-lg font-bold text-white">
                {pick({ bn: "সার্ভিস", en: "Services" })}
              </h3>
              <ul className="space-y-2">
                {serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {pick(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display mb-4 text-lg font-bold text-white">
                {pick({ bn: "দ্রুত লিঙ্ক", en: "Quick Links" })}
              </h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {pick(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-display mb-4 text-lg font-bold text-white">
                {pick({ bn: "যোগাযোগ", en: "Contact" })}
              </h3>
              <ul className="space-y-2 text-[15px] leading-[26px] text-white/70">
                <li>
                  <a href={SITE_CONFIG.contact.phoneHref} className="transition-colors hover:text-emerald-300">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="transition-colors hover:text-emerald-300">
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li>{pick({ bn: "রামপুরা, ঢাকা–১২১৯", en: "Rampura, Dhaka-1219" })}</li>
                <li>{pick(SITE_CONFIG.contact.hours)}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 px-4 py-[18px]">
          <p className="text-center text-sm leading-[23px] text-white/60">
            © {fmtNum("2026")} Rabbit Service ·{" "}
            {pick({ bn: "ডিজাইন ও ডেভেলপমেন্ট:", en: "Design & Development:" })}{" "}
            <span className="font-semibold text-emerald-300">Biswas IT Firm</span>
          </p>
        </div>

        {/* Spacer so the mobile sticky bar never covers footer content */}
        {!hideMobileStickyBar && <div className="h-16 md:hidden" aria-hidden="true" />}
      </footer>

      {/* Floating WhatsApp button */}
      <a
        href={SITE_CONFIG.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={pick({ bn: "হোয়াটসঅ্যাপে যোগাযোগ করুন", en: "Chat on WhatsApp" })}
        className="fixed right-5 bottom-5 z-40 inline-flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[var(--accent-cta)] text-white shadow-[0_12px_30px_rgba(16,185,129,0.4)] transition-transform duration-300 hover:-translate-y-1 md:right-6 md:bottom-6"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>

      {/* Mobile Sticky Bottom Bar: Call | Book (hidden on /booking & /track-booking) */}
      {!hideMobileStickyBar && (
        <div
          className={`fixed right-0 bottom-0 left-0 z-40 border-t border-[var(--border-light)] bg-white/90 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md transition-all duration-300 ease-out motion-reduce:transition-none md:hidden dark:border-white/10 dark:bg-zinc-950/90 ${
            showMobileBar ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
          }`}
        >
          <div className="mx-auto flex max-w-md items-center gap-2.5">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--bg-dark)] px-3 py-2.5 text-sm font-bold whitespace-nowrap text-[var(--bg-dark)] dark:border-white/40 dark:text-white"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{pick({ bn: "কল করুন", en: "Call Now" })}</span>
            </a>
            <Link
              href="/booking"
              className="inline-flex min-h-[48px] flex-[1.2] items-center justify-center gap-2 rounded-lg bg-[var(--accent-cta)] px-3 py-2.5 text-sm font-bold whitespace-nowrap text-white"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.bookNow}</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
