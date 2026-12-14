"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Search, type LucideIcon } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

export function ModernSelect({
  value,
  onChange,
  options,
  placeholder,
  icon: Icon,
  ariaLabel,
  searchPlaceholder = "Search...",
}: {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder: string;
  icon: LucideIcon;
  ariaLabel: string;
  searchPlaceholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value);

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [options, query]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 text-left text-sm font-medium transition-all dark:bg-[#121215] ${
          open
            ? "border-[#5B14E6] ring-2 ring-[#5B14E6]/25"
            : "border-white/20 hover:border-[#5B14E6]/50 dark:border-[#27272d]"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <Icon className="h-4 w-4 shrink-0 text-[#5B14E6] dark:text-violet-400" aria-hidden="true" />
          <span
            className={`truncate ${
              selected ? "text-slate-900 dark:text-slate-100" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {selected ? selected.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-300 dark:text-slate-400 ${
            open ? "rotate-180 text-[#5B14E6]" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute right-0 left-0 z-50 mt-2 overflow-hidden rounded-2xl border border-[var(--border-color)] bg-white shadow-2xl dark:bg-[#121215]"
          >
            {/* Live Search inside Dropdown */}
            <div className="border-b border-[var(--border-color)] p-2">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full rounded-xl bg-slate-100 py-2 pr-3 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none dark:bg-[#1a1a20] dark:text-slate-100"
                />
              </div>
            </div>

            <ul role="listbox" className="max-h-60 overflow-y-auto p-1.5">
              <li>
                <button
                  type="button"
                  role="option"
                  aria-selected={value === ""}
                  onClick={() => {
                    onChange("");
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    value === ""
                      ? "bg-[#5B14E6]/10 font-semibold text-[#5B14E6] dark:text-violet-300"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#1a1a20]"
                  }`}
                >
                  <span>{placeholder}</span>
                  {value === "" && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                </button>
              </li>

              {filteredOptions.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <li key={opt.value}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onChange(opt.value);
                        setOpen(false);
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                        isSelected
                          ? "bg-[#5B14E6] font-semibold text-white"
                          : "text-slate-800 hover:bg-[#f4effe] hover:text-[#5B14E6] dark:text-slate-200 dark:hover:bg-[#1a1a20] dark:hover:text-violet-300"
                      }`}
                    >
                      <span className="truncate">{opt.label}</span>
                      {isSelected && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                    </button>
                  </li>
                );
              })}

              {filteredOptions.length === 0 && (
                <li className="px-3.5 py-4 text-center text-xs text-slate-400">
                  No matching options
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
