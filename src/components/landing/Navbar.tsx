"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const LINKS: { label: string; href: string }[] = [
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="Cliqsan — home">
      <span className="relative grid h-9 w-9 place-items-center">
        <span className="absolute h-6 w-6 rotate-45 rounded-[7px] bg-electric" />
        <span className="absolute h-2.5 w-2.5 rounded-full bg-white" />
      </span>
      <span className={`text-lg font-bold tracking-tight ${dark ? "text-white" : "text-coal"}`}>
        cliqsan<span className="text-electric">.</span>
      </span>
    </a>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E7EB] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-[15px] font-medium text-coal/80 transition-colors hover:bg-electric-soft hover:text-electric"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-coal px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-electric sm:inline-flex"
          >
            Start Project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#E5E7EB] text-coal transition-colors hover:bg-mist md:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[#E5E7EB] bg-white px-4 pt-2 pb-4 md:hidden" aria-label="Mobile navigation">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3 text-[15px] font-semibold text-coal transition-colors hover:bg-electric-soft hover:text-electric"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-1.5 rounded-full bg-coal px-5 py-3 text-sm font-semibold text-white"
          >
            Start Project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
