"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CalendarCheck,
  ChevronDown,
  Home,
  Info,
  Phone,
  Rabbit,
  SearchCheck,
  Users,
  Wrench,
} from "lucide-react";
import { SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { useTheme } from "@/lib/theme/context";
import { AppearanceToggle, LanguageToggle } from "@/components/ui/Toggles";

/**
 * Glassmorphism sticky navbar (72px).
 * Over the dark hero (home, top): deep-violet glass.
 * After scrolling past the hero: white glass with a subtle shadow.
 * On inner pages / in dark mode it uses the light (or dark) glass variant.
 */
export function Navbar() {
  const pathname = usePathname();
  const { t, pick } = useI18n();
  const { theme } = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  const isHome = pathname === "/";
  const onDarkHero = isHome && !pastHero;
  const lightSurface = onDarkHero || theme === "dark";

  useEffect(() => {
    setDrawerOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  // Switch glass variant once the hero has scrolled out of view
  useEffect(() => {
    if (!isHome) {
      setPastHero(true);
      return;
    }
    const check = () => {
      const hero = document.getElementById("home-hero");
      if (hero) {
        setPastHero(hero.getBoundingClientRect().bottom <= 80);
      } else {
        setPastHero(window.scrollY > 520);
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [isHome, pathname]);

  // Escape key & background scroll lock for the mobile drawer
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

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const navLinkClass = (active: boolean) =>
    `relative rounded-full px-3 py-2 text-[15px] font-semibold transition-colors duration-300 ${
      lightSurface
        ? active
          ? "text-white"
          : "text-white/85 hover:bg-white/10 hover:text-white"
        : active
          ? "bg-[var(--bg-tint)] text-[var(--bg-hero)] dark:text-white"
          : "text-[var(--text-main)] hover:bg-[var(--bg-tint)] hover:text-[var(--bg-hero)] dark:text-zinc-50 dark:hover:bg-white/10"
    }`;

  const popularServices = SERVICES.filter((s) => s.popular);

  const mobileLinks = [
    { href: "/", label: t.nav.home, icon: Home },
    { href: "/services", label: t.nav.services, icon: Wrench },
    { href: "/team", label: t.nav.team, icon: Users },
    { href: "/about", label: t.nav.about, icon: Info },
    { href: "/contact", label: t.nav.contact, icon: Phone },
    { href: "/track-booking", label: t.nav.trackBooking, icon: SearchCheck },
  ];

  return (
    <>
      {/* Demo notice bar (scrolls away, sticky header stays) */}
      <div className="bg-[var(--bg-dark)] px-4 py-1.5 text-center">
        <p className="text-[13px] leading-5 text-white/75">
          {pick({ bn: "ডেমো: নাম, নম্বর ও দাম নমুনা", en: "Demo: names, numbers & prices are samples" })}
        </p>
      </div>

      <header
        className="sticky top-0 z-40 h-[72px] transition-[background-color,border-color,box-shadow] duration-500"
        style={
          onDarkHero
            ? {
                background: "rgba(36, 20, 94, 0.65)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                borderBottom: "1px solid rgba(255, 255, 255, 0.14)",
              }
            : theme === "dark"
              ? {
                  background: "rgba(20, 16, 31, 0.82)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.25)",
                }
              : {
                  background: "rgba(255, 255, 255, 0.82)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  borderBottom: "1px solid var(--border-light)",
                  boxShadow: "0 8px 24px rgba(15, 23, 42, 0.06)",
                }
        }
      >
        <div className="mx-auto flex h-full w-full max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6">
          {/* Brand */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-xl" aria-label="Rabbit Service — home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[var(--accent-badge)] to-[var(--bg-hero)] shadow-[0_8px_20px_rgba(91,52,229,0.35)]">
              <Rabbit className="h-6 w-6 text-white" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span
                className={`font-display block text-lg font-extrabold tracking-tight transition-colors duration-300 ${
                  lightSurface ? "text-white" : "text-[var(--text-main)] dark:text-zinc-50"
                }`}
              >
                Rabbit Service
              </span>
              <span
                className={`hidden text-[11px] font-medium transition-colors duration-300 sm:block ${
                  lightSurface ? "text-white/70" : "text-[var(--text-muted)] dark:text-zinc-400"
                }`}
              >
                {pick({ bn: "ঢাকার দ্রুত হোম সার্ভিস", en: "Fast Home Service in Dhaka" })}
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
            <Link href="/" className={navLinkClass(isActive("/"))}>
              {t.nav.home}
            </Link>

            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((v) => !v)}
                className={`${navLinkClass(isActive("/services"))} inline-flex items-center gap-1`}
              >
                {t.nav.services}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              <div
                className={`absolute top-full left-1/2 w-72 -translate-x-1/2 pt-3 transition-all duration-200 ${
                  servicesOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"
                }`}
              >
                <div className="overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white p-2 shadow-[0_24px_48px_rgba(36,20,94,0.16)] dark:bg-zinc-900">
                  {popularServices.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--text-main)] transition-colors hover:bg-[var(--bg-tint)] hover:text-[var(--bg-hero)] dark:text-zinc-50 dark:hover:bg-white/10"
                    >
                      {pick(s.chipLabel ?? s.title)}
                      <span className="text-xs font-medium text-[var(--text-muted)]">{s.demoStartingPriceBdt}</span>
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    className="mt-1 block rounded-xl bg-[var(--bg-tint)] px-3 py-2.5 text-center text-sm font-bold text-[var(--bg-hero)] transition-colors hover:bg-[var(--accent-badge)] hover:text-white dark:bg-white/10 dark:text-white"
                  >
                    {pick({ bn: "সব সার্ভিস দেখুন", en: "View all services" })}
                  </Link>
                </div>
              </div>
            </div>

            <Link href="/team" className={navLinkClass(isActive("/team"))}>
              {t.nav.team}
            </Link>
            <Link href="/about" className={navLinkClass(isActive("/about"))}>
              {t.nav.about}
            </Link>
            <Link href="/contact" className={navLinkClass(isActive("/contact"))}>
              {t.nav.contact}
            </Link>
          </nav>

          {/* Right utilities */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden md:block">
              <LanguageToggle />
            </div>
            <div className="hidden xl:block">
              <AppearanceToggle />
            </div>
            <Link
              href="/technician/login"
              className={`hidden rounded-full px-3 py-2 text-[15px] font-semibold transition-colors duration-300 sm:block ${
                lightSurface
                  ? "text-white/85 hover:bg-white/10 hover:text-white"
                  : "text-[var(--text-main)] hover:bg-[var(--bg-tint)] dark:text-zinc-50 dark:hover:bg-white/10"
              }`}
            >
              {pick({ bn: "সাইন ইন", en: "Sign In" })}
            </Link>
            <Link
              href="/booking"
              className="hidden items-center gap-2 rounded-lg bg-[var(--accent-cta)] px-4 py-2.5 text-[15px] font-bold text-white shadow-[0_8px_20px_rgba(16,185,129,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-cta-hover)] sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {t.nav.bookNow}
            </Link>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? t.nav.closeMenu : t.nav.openMenu}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors lg:hidden ${
                lightSurface
                  ? "border-white/25 bg-white/10 text-white"
                  : "border-[var(--border-light)] bg-white text-[var(--text-main)] dark:bg-zinc-900 dark:text-zinc-50"
              }`}
            >
              <span className="flex w-5 flex-col items-end gap-[5px]" aria-hidden="true">
                <span className={`h-[2px] w-5 rounded-full bg-current transition-all duration-500 ${drawerOpen ? "translate-y-[7px] rotate-45" : ""}`} />
                <span className={`h-[2px] w-3.5 rounded-full bg-current transition-all duration-300 ${drawerOpen ? "w-0 opacity-0" : ""}`} />
                <span className={`h-[2px] w-4 rounded-full bg-current transition-all duration-500 ${drawerOpen ? "w-5 -translate-y-[7px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 overflow-hidden lg:hidden ${drawerOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!drawerOpen}
      >
        <div
          className={`fixed inset-0 bg-black/55 transition-opacity duration-500 ${drawerOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
        <aside
          className={`fixed top-0 right-0 bottom-0 flex w-80 max-w-[85vw] flex-col border-l border-[var(--border-light)] bg-white p-5 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-zinc-900 ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[var(--border-light)] pb-4">
            <span className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[var(--accent-badge)] to-[var(--bg-hero)]">
                <Rabbit className="h-5 w-5 text-white" aria-hidden="true" />
              </span>
              <span className="font-display text-base font-extrabold text-[var(--text-main)] dark:text-zinc-50">
                Rabbit Service
              </span>
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label={t.nav.closeMenu}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-light)] text-[var(--text-main)] transition-transform duration-300 hover:rotate-90 dark:text-zinc-50"
            >
              <span className="relative h-4 w-4" aria-hidden="true">
                <span className="absolute top-1/2 left-0 h-0.5 w-4 -translate-y-1/2 rotate-45 rounded-full bg-current" />
                <span className="absolute top-1/2 left-0 h-0.5 w-4 -translate-y-1/2 -rotate-45 rounded-full bg-current" />
              </span>
            </button>
          </div>

          <nav className="mt-4 flex-1 space-y-1.5 overflow-y-auto" aria-label="Mobile Navigation">
            {mobileLinks.map((item, idx) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{ transitionDelay: drawerOpen ? `${idx * 35}ms` : "0ms" }}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition-all duration-300 ${
                    drawerOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                  } ${
                    active
                      ? "bg-[var(--bg-hero)] text-white shadow-sm"
                      : "text-[var(--text-main)] hover:bg-[var(--bg-tint)] dark:text-zinc-50 dark:hover:bg-white/10"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <Link
              href="/technician/login"
              className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold text-[var(--text-main)] transition-colors hover:bg-[var(--bg-tint)] dark:text-zinc-50 dark:hover:bg-white/10"
            >
              <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{pick({ bn: "টেকনিশিয়ান সাইন ইন", en: "Technician Sign In" })}</span>
            </Link>
          </nav>

          <div className="mt-4 space-y-3 border-t border-[var(--border-light)] pt-4">
            <div className="flex items-center justify-between gap-2">
              <LanguageToggle />
              <AppearanceToggle />
            </div>
            <Link
              href="/booking"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-cta)] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--accent-cta-hover)]"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              {t.nav.bookNow}
            </Link>
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-light)] px-4 py-2.5 text-sm font-semibold text-[var(--text-main)] dark:text-zinc-50"
            >
              <Phone className="h-4 w-4 text-[var(--accent-cta)]" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
