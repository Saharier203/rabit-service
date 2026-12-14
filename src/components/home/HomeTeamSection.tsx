"use client";

import Link from "next/link";
import { ArrowRight, Phone, UserRound } from "lucide-react";
import { DEMO_TEAM_MEMBERS } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";

function getInitials(name: string): string {
  const words = name.replace(/^(Md\.|মো\.)\s*/i, "").trim().split(/\s+/);
  return words
    .slice(0, 2)
    .map((w) => w[0] || "")
    .join("")
    .toUpperCase();
}

export function HomeTeamSection() {
  const { pick } = useI18n();
  const featured = DEMO_TEAM_MEMBERS.slice(0, 4);

  return (
    <section className="bg-[var(--bg-subtle)]/55 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#5B14E6] uppercase dark:text-violet-300">
              {SITE_CONFIG.isDemo
                ? pick({ bn: "বিশেষজ্ঞ টিম (নমুনা প্রোফাইল)", en: "Expert Team (Demo Profiles)" })
                : pick({ bn: "বিশেষজ্ঞ টিম", en: "Expert Team" })}
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {pick({ bn: "যাঁদের হাতে আপনার ঘর", en: "Specialists You Can Trust" })}
            </h2>
          </div>

          <Link
            href="/team"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B14E6] hover:underline dark:text-violet-300"
          >
            <span>{pick({ bn: "পুরো টিম দেখুন", en: "View Full Team" })}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((member) => (
            <article
              key={member.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                {/* Dark Navy Top Header */}
                <div className="flex items-center gap-3 bg-[#0E1428] px-4 py-4 text-white">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#5B14E6] text-xs font-bold text-white shadow-sm">
                    {getInitials(pick(member.name))}
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] font-semibold text-violet-300">
                      {member.id}
                    </span>
                    <h3 className="font-display truncate text-sm font-bold">
                      {pick(member.name)}
                    </h3>
                  </div>
                </div>

                {/* Skills + Meta */}
                <div className="p-4">
                  <div className="flex flex-wrap gap-1.5">
                    {member.skills.slice(0, 3).map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[#5B14E6] dark:text-violet-300"
                      >
                        {pick(skill)}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 truncate text-xs text-[var(--text-muted)]">
                    {member.experienceYears} {pick({ bn: "বছর", en: "yrs" })} •{" "}
                    {pick(member.areas)}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 px-4 pb-4">
                <Link
                  href={`/team/${member.id}`}
                  className="rabbit-btn-outline flex-1 !rounded-full !px-3 !py-2 text-xs"
                >
                  <UserRound className="rabbit-btn-icon h-3.5 w-3.5" aria-hidden="true" />
                  <span>{pick({ bn: "প্রোফাইল", en: "Profile" })}</span>
                </Link>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="rabbit-btn flex-1 !rounded-full !px-3 !py-2 text-xs"
                >
                  <Phone className="rabbit-btn-icon h-3.5 w-3.5" aria-hidden="true" />
                  <span>{pick({ bn: "যাচাই কল", en: "Verify Call" })}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
