"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SERVICE_CATEGORIES, SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";

export function Footer() {
  const { t, pick } = useI18n();
  const featuredServices = SERVICES.slice(0, 2);

  return (
    <>
      <footer className="border-t border-[var(--border-color)] bg-[#0E1428] text-slate-200 dark:bg-[#090812]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/images/logo-icon.jpeg"
                  alt="Rabbit Service"
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-xl object-cover"
                />
                <div>
                  <span className="font-display block text-lg font-bold text-white">Rabbit</span>
                  <span className="block text-[10px] font-semibold tracking-[0.2em] text-slate-400 uppercase">
                    SERVICE
                  </span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                {pick({
                  bn: "বাসা, অফিস ও নতুন নির্মিত প্রপার্টির মেরামত, রক্ষণাবেক্ষণ, ইন্সটলেশন ও সম্পূর্ণ প্রপার্টি সলিউশন। আপনার প্রয়োজনে, আমরা হাজির।",
                  en: "Complete home maintenance, repairs, installations, and property solutions for residential, commercial, and new construction properties.",
                })}
              </p>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-display mb-3 text-sm font-semibold text-white">
                {t.footer.servicesHeading}
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {SERVICE_CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/services?category=${cat.id}`}
                      className="transition-colors hover:text-violet-300"
                    >
                      {pick(cat.title)}
                    </Link>
                  </li>
                ))}
                {featuredServices.map((srv) => (
                  <li key={srv.slug}>
                    <Link
                      href={`/services/${srv.slug}`}
                      className="transition-colors hover:text-violet-300"
                    >
                      {pick(srv.title)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display mb-3 text-sm font-semibold text-white">
                {t.footer.quickLinksHeading}
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <Link href="/solutions" className="transition-colors hover:text-violet-300">
                    {t.nav.solutions}
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="transition-colors hover:text-violet-300">
                    {t.nav.team}
                  </Link>
                </li>
                <li>
                  <Link href="/track-booking" className="transition-colors hover:text-violet-300">
                    {t.nav.trackBooking}
                  </Link>
                </li>
                <li>
                  <Link href="/about#guarantee" className="transition-colors hover:text-violet-300">
                    {t.footer.guaranteeTermsLink}
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="transition-colors hover:text-violet-300">
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <Link href="/admin/login" className="transition-colors hover:text-violet-300">
                    {t.nav.adminPanel}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact (Demo) */}
            <div>
              <h3 className="font-display mb-3 text-sm font-semibold text-white">
                {t.footer.contactHeading}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <a href={SITE_CONFIG.contact.phoneHref} className="hover:text-violet-300">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-violet-300">
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <span>{pick(SITE_CONFIG.contact.address)}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <span>{pick(SITE_CONFIG.contact.hours)}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-400">
            <p>{t.footer.copyright}</p>
          </div>
        </div>
      </footer>

      {/* Two Sticky Floating Action Buttons: Call on Top, WhatsApp Below */}
      <div className="fixed right-5 bottom-5 z-40 flex flex-col items-center gap-3">
        <a
          href={SITE_CONFIG.contact.phoneHref}
          aria-label={SITE_CONFIG.isDemo ? "Call Rabbit Service (Demo)" : "Call Rabbit Service"}
          className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-linear-to-b from-[#7C3AED] to-[#5B14E6] text-white shadow-[0_0_0_4px_rgba(91,20,230,0.16),0_10px_24px_-4px_rgba(91,20,230,0.55)] transition-transform duration-300 hover:-translate-y-1"
        >
          <Phone
            className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
            aria-hidden="true"
          />
        </a>
        <a
          href={SITE_CONFIG.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={SITE_CONFIG.isDemo ? "WhatsApp Support (Demo)" : "WhatsApp Support"}
          className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-linear-to-b from-emerald-500 to-emerald-600 text-white shadow-[0_0_0_4px_rgba(16,185,129,0.16),0_10px_24px_-4px_rgba(5,150,105,0.5)] transition-transform duration-300 hover:-translate-y-1"
        >
          <MessageCircle
            className="h-6 w-6 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
            aria-hidden="true"
          />
        </a>
      </div>
    </>
  );
}
