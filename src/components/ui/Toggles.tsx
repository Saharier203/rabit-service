"use client";

import { Moon, Power, Sun } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { useTheme } from "@/lib/theme/context";

/**
 * Appearance Mode pill toggle inspired by Image 2:
 * Dual-slot pill with Sun & Moon icons and smooth sliding circular thumb.
 */
export function AppearanceToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative inline-flex h-10 w-[76px] shrink-0 items-center justify-between rounded-full border border-[var(--border-color)] bg-slate-100 p-1 shadow-inner transition-colors duration-300 dark:border-[#2e294e] dark:bg-[#141222]"
    >
      {/* Sliding active thumb */}
      <span
        aria-hidden="true"
        className={`absolute top-1 left-1 h-8 w-8 rounded-full bg-white shadow-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#232038] ${
          isDark ? "translate-x-9" : "translate-x-0"
        }`}
      />
      <span className="relative z-10 flex h-8 w-8 items-center justify-center">
        <Sun
          className={`h-4 w-4 transition-colors duration-300 ${
            !isDark ? "text-amber-500" : "text-slate-500"
          }`}
          aria-hidden="true"
        />
      </span>
      <span className="relative z-10 flex h-8 w-8 items-center justify-center">
        <Moon
          className={`h-4 w-4 transition-colors duration-300 ${
            isDark ? "text-amber-400" : "text-slate-400"
          }`}
          aria-hidden="true"
        />
      </span>
    </button>
  );
}

/**
 * Tactile glowing pill toggle inspired by Image 3:
 * Recessed dark pill track with purple brand glow and sliding tactile thumb for Bangla/English.
 */
export function LanguageToggle() {
  const { locale, toggleLocale } = useI18n();
  const isEn = locale === "en";

  return (
    <button
      type="button"
      onClick={toggleLocale}
      role="switch"
      aria-checked={isEn}
      aria-label={isEn ? "Switch language to Bangla" : "Switch language to English"}
      className="group relative inline-flex h-10 w-[86px] shrink-0 items-center rounded-full border border-[#5B14E6]/50 bg-linear-to-r from-[#231f35] via-[#2f1d5e] to-[#5B14E6] p-1 shadow-[0_0_14px_rgba(91,20,230,0.35),inset_0_2px_4px_rgba(0,0,0,0.45)] transition-all duration-300"
    >
      {/* Track label on opposite side of thumb */}
      <span
        className={`pointer-events-none absolute text-[11px] font-bold tracking-wide text-white transition-all duration-300 ${
          isEn ? "left-2.5" : "right-2.5"
        }`}
      >
        {isEn ? "EN" : "বাং"}
      </span>

      {/* Tactile sliding thumb */}
      <span
        aria-hidden="true"
        className={`relative z-10 flex h-8 w-10 items-center justify-center rounded-full border border-white/15 bg-linear-to-b from-[#3d3b4e] to-[#232230] shadow-[0_2px_8px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.2)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isEn ? "translate-x-[36px]" : "translate-x-0"
        }`}
      >
        <Power
          className="h-3.5 w-3.5 text-violet-300 transition-transform duration-300 group-hover:scale-110"
          aria-hidden="true"
        />
      </span>
    </button>
  );
}
