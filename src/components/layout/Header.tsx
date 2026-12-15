"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CalendarCheck,
  Home,
  Info,
  Phone,
  SearchCheck,
  Users,
  Wrench,
} from "lucide-react";
import { RabbitButtonLink } from "@/components/ui/RabbitButton";
import { AppearanceToggle, LanguageToggle } from "@/components/ui/Toggles";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";

export function Header() {
  const pathname = usePathname();
  const { t, pick } = useI18n();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Reference order: হোম, সার্ভিস, আমাদের টিম, আমাদের সম্পর্কে, যোগাযোগ, বুকিং ট্র্যাক
  const navItems = [
    { href: "/", label: t.nav.home, icon: Home },
    { href: "/services", label: t.nav.services, icon: Wrench },
    { href: "/team", label: t.nav.team, icon: Users },
    { href: "/about", label: t.nav.about, icon: Info },
    { href: "/contact", label: t.nav.contact, icon: Phone },
    { href: "/track-booking", label: t.nav.trackBooking, icon: SearchCheck },
  ];

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Escape key & background scroll lock
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Demo notice bar (teal, above sticky header) */}
      <div className="bg-cyan-900 px-4 py-[3px] text-center">
        <p className="text-[13px] leading-7 text-white">
          {pick({ bn: "ডেমো: নাম, নম্বর ও দাম নমুনা", en: "Demo: names, numbers & prices are samples" })}
        </p>
      </div>

      <header className="sticky top-0 z-40 border-b border-stone-200 dark:border-white/10 bg-white/95 dark:bg-zinc-950/90 backdrop-blur-[12px]">
        <div className="mx-auto flex h-[78px] w-full max-w-[1180px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-2"
          >
            <Image
              src="/images/logo-icon-orange.png"
              alt="Rabbit Service Logo"
              width={48}
              height={48}
              className="h-12 w-12 rounded-[10px] object-cover"
            />
            <div className="leading-tight">
              <span className="font-display block text-[21px] leading-[23px] font-bold text-zinc-900 dark:text-zinc-50">
                Rabbit Service
              </span>
              <span className="block text-xs font-normal text-gray-600 dark:text-zinc-400">
                {pick({ bn: "ঢাকার দ্রুত হোম সার্ভিস", en: "Fast Home Service in Dhaka" })}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-[26px] lg:flex" aria-label="Main Navigation">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-base font-semibold transition-colors ${
                    active
                      ? "text-orange-500"
                      : "text-zinc-900 dark:text-zinc-50 hover:text-orange-500"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-[3px] left-0 h-[3px] w-[26px] rounded-full bg-orange-500"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2.5">
            <LanguageToggle />
            <div className="hidden lg:block">
              <AppearanceToggle />
            </div>

            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="hidden min-h-[46px] items-center justify-center gap-[9px] rounded-xl bg-orange-500 px-5 py-2.5 text-[17px] font-semibold text-white transition-colors hover:bg-orange-600 sm:inline-flex"
            >
              <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
              <span>{pick({ bn: "কল করুন", en: "Call Now" })}</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 dark:border-white/10 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 shadow-xs transition-colors hover:bg-orange-50 dark:hover:bg-white/10 lg:hidden"
            >
              <span className="flex w-5 flex-col items-end gap-[5px]" aria-hidden="true">
                <span
                  className={`h-[2px] rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    drawerOpen ? "w-5 translate-y-[7px] rotate-45" : "w-5"
                  }`}
                />
                <span
                  className={`h-[2px] rounded-full bg-orange-500 transition-all duration-300 ${
                    drawerOpen ? "w-0 opacity-0" : "w-3.5 opacity-100"
                  }`}
                />
                <span
                  className={`h-[2px] rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    drawerOpen ? "w-5 -translate-y-[7px] -rotate-45" : "w-4"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Right-Side Drawer */}
      <div
        className={`fixed inset-0 z-50 overflow-hidden lg:hidden ${
          drawerOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!drawerOpen}
      >
        <div
          className={`fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity duration-500 ease-out ${
            drawerOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />

        <aside
          className={`fixed top-0 right-0 bottom-0 flex w-80 max-w-[85vw] flex-col border-l border-stone-200 dark:border-white/10 bg-white dark:bg-zinc-900 p-5 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-stone-200 dark:border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/logo-icon-orange.png"
                alt="Rabbit Service"
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg object-cover"
              />
              <span className="font-display text-base font-bold text-zinc-900 dark:text-zinc-50">
                Rabbit Service
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label={t.nav.closeMenu}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 dark:border-white/10 text-zinc-900 dark:text-zinc-50 transition-transform duration-300 hover:rotate-90"
            >
              <span className="relative h-4 w-4" aria-hidden="true">
                <span className="absolute top-1/2 left-0 h-0.5 w-4 -translate-y-1/2 rotate-45 rounded-full bg-current" />
                <span className="absolute top-1/2 left-0 h-0.5 w-4 -translate-y-1/2 -rotate-45 rounded-full bg-current" />
              </span>
            </button>
          </div>

          <nav className="mt-4 flex-1 space-y-1.5 overflow-y-auto" aria-label="Mobile Navigation">
            {navItems.map((item, idx) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{ transitionDelay: drawerOpen ? `${idx * 35}ms` : "0ms" }}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition-all duration-300 ${
                    drawerOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                  } ${
                    active
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-zinc-900 dark:text-zinc-50 hover:bg-orange-50 dark:hover:bg-white/10"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 space-y-3 border-t border-stone-200 dark:border-white/10 pt-4">
            <div className="flex items-center justify-between rounded-xl border border-stone-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-3.5 py-2.5">
              <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-50">Theme</span>
              <AppearanceToggle />
            </div>
            <RabbitButtonLink href="/booking" icon={CalendarCheck} className="w-full">
              {t.nav.bookNow}
            </RabbitButtonLink>
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="rabbit-btn-outline w-full text-sm"
            >
              <Phone className="rabbit-btn-icon h-4 w-4 text-orange-500" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
