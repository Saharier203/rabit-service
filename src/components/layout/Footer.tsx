"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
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
    {
      label: { bn: "ইলেকট্রিক্যাল", en: "Electrical" },
      href: "/services/electrical-servicing",
    },
    {
      label: { bn: "প্লাম্বিং", en: "Plumbing" },
      href: "/services/plumbing-water-line-repair",
    },
    {
      label: { bn: "রং ও পেইন্টিং", en: "Painting" },
      href: "/services/interior-exterior-wall-painting",
    },
    {
      label: { bn: "এসি সার্ভিস", en: "AC Service" },
      href: "/services/ac-servicing-repair",
    },
  ];

  const quickLinks = [
    { label: { bn: "আমাদের টিম", en: "Our Team" }, href: "/team" },
    { label: { bn: "বুকিং ট্র্যাক", en: "Track Booking" }, href: "/track-booking" },
    { label: { bn: "গ্যারান্টির শর্ত", en: "Guarantee Terms" }, href: "/about#guarantee" },
    { label: { bn: "অ্যাডমিন", en: "Admin" }, href: "/admin" },
  ];

  const linkClass =
    "text-[17px] leading-[28px] text-white transition-colors hover:text-orange-500";

  return (
    <>
      <footer className="bg-zinc-900 text-stone-300">
        <div className="mx-auto w-full max-w-[1180px] px-4 pt-[70px] pb-10 sm:px-6">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3">
                <Image
                  src="/images/logo-icon-orange.png"
                  alt="Rabbit Service"
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-[10px] object-cover"
                />
                <div className="leading-tight">
                  <span className="font-display block text-[21px] leading-[23px] font-bold text-stone-300">
                    Rabbit Service
                  </span>
                  <span className="block text-xs text-gray-600 dark:text-zinc-400">
                    {pick({ bn: "ঢাকার দ্রুত হোম সার্ভিস", en: "Fast Home Service in Dhaka" })}
                  </span>
                </div>
              </div>
              <p className="mt-5 max-w-[340px] text-[17px] leading-[28px] text-stone-300">
                {pick({
                  bn: "খরগোশের মতো দ্রুত, কাজে দায়িত্বশীল। ঢাকায় যাচাইকৃত মিস্ত্রির নির্ভরযোগ্য হোম সার্ভিস।",
                  en: "Fast as a rabbit, responsible at work. Dhaka's trusted home service with verified technicians.",
                })}
              </p>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-display mb-4 text-[22px] leading-6 font-bold text-white">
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
              <h3 className="font-display mb-4 text-[22px] leading-6 font-bold text-white">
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
              <h3 className="font-display mb-4 text-[22px] leading-6 font-bold text-white">
                {pick({ bn: "যোগাযোগ", en: "Contact" })}
              </h3>
              <ul className="space-y-2 text-[17px] leading-[28px] text-white">
                <li>
                  <a href={SITE_CONFIG.contact.phoneHref} className="transition-colors hover:text-orange-500">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="transition-colors hover:text-orange-500">
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li className="text-stone-300">
                  {pick({ bn: "রামপুরা, ঢাকা–১২১৯", en: "Rampura, Dhaka-1219" })}
                </li>
                <li className="text-stone-300">{pick(SITE_CONFIG.contact.hours)}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 px-4 py-[18px]">
          <p className="text-center text-sm leading-[23px] text-stone-300">
            © {fmtNum("2026")} Rabbit Service ·{" "}
            {pick({ bn: "ডিজাইন ও ডেভেলপমেন্ট:", en: "Design & Development:" })}{" "}
            <span className="font-semibold text-orange-500">Biswas IT Firm</span>
          </p>
        </div>

        {/* Spacer so the mobile sticky bar never covers footer content */}
        {!hideMobileStickyBar && <div className="h-16 md:hidden" aria-hidden="true" />}
      </footer>

      {/* Floating WhatsApp button (reference: green circle, bottom-right) */}
      <a
        href={SITE_CONFIG.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={pick({ bn: "হোয়াটসঅ্যাপে যোগাযোগ করুন", en: "Chat on WhatsApp" })}
        className="fixed right-5 bottom-5 z-40 inline-flex h-[58px] w-[58px] items-center justify-center rounded-full bg-green-800 text-white shadow-[0_12px_30px_rgba(17,96,58,0.30)] transition-transform duration-300 hover:-translate-y-1 md:right-6 md:bottom-6"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>

      {/* Mobile Sticky Bottom Bar: Call | Book (hidden on /booking & /track-booking) */}
      {!hideMobileStickyBar && (
        <div
          className={`fixed right-0 bottom-0 left-0 z-40 border-t border-stone-200 dark:border-white/10 bg-white/95 dark:bg-zinc-950/90 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md transition-all duration-300 ease-out motion-reduce:transition-none md:hidden ${
            showMobileBar
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-full opacity-0"
          }`}
        >
          <div className="mx-auto flex max-w-md items-center gap-2.5">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-cyan-900 dark:border-sky-100/40 px-3 py-2.5 text-sm font-semibold text-cyan-900 dark:text-sky-100"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{pick({ bn: "কল করুন", en: "Call Now" })}</span>
            </a>
            <Link
              href="/booking"
              className="inline-flex min-h-[48px] flex-[1.2] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-orange-500 px-3 py-2.5 text-sm font-semibold text-white"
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
