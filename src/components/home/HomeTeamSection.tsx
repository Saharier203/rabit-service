"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, Phone } from "lucide-react";
import { DEMO_TEAM_MEMBERS } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { toBnDigits } from "@/lib/numerals";
import type { LocalizedText } from "@/types/booking";

function getInitials(name: string): string {
  const words = name.replace(/^(Md\.|মো\.)\s*/i, "").trim().split(/\s+/);
  return words
    .slice(0, 2)
    .map((w) => w[0] || "")
    .join("");
}

// Reference display overrides (homepage cards)
const REFERENCE_EXPERIENCE: Record<string, number> = {
  "RS-101": 8,
  "RS-102": 10,
  "RS-103": 7,
  "RS-104": 12,
};

const REFERENCE_SKILLS: Record<string, LocalizedText[]> = {
  "RS-101": [
    { bn: "ইলেকট্রিক্যাল", en: "Electrical" },
    { bn: "ইনস্টলেশন", en: "Installation" },
  ],
  "RS-102": [{ bn: "প্লাম্বিং", en: "Plumbing" }],
  "RS-103": [{ bn: "এসি সার্ভিস", en: "AC Service" }],
  "RS-104": [{ bn: "রং ও পেইন্টিং", en: "Painting" }],
};

export function HomeTeamSection() {
  const { locale, pick } = useI18n();
  const fmtNum = (val: string | number) => (locale === "bn" ? toBnDigits(val) : String(val));
  const featured = DEMO_TEAM_MEMBERS.slice(0, 4);

  return (
    <section className="bg-orange-50/80 dark:bg-white/5 py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-6">
        <div className="mb-[42px] flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[17px] font-bold tracking-[0.04em] text-orange-500">
              {pick({ bn: "বিশেষজ্ঞ টিম", en: "Expert Team" })}
            </p>
            <h2 className="font-display mt-1 text-[32px] leading-[38px] font-extrabold text-zinc-900 dark:text-zinc-50 sm:text-[40px] sm:leading-[45px]">
              {pick({ bn: "যাঁদের হাতে আপনার ঘর", en: "In Whose Hands Your Home Is" })}
            </h2>
          </div>

          <Link
            href="/team"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[17px] font-bold text-orange-500 hover:underline"
          >
            <span>{pick({ bn: "পুরো টিম দেখুন", en: "View Full Team" })}</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((member) => {
            const experience = REFERENCE_EXPERIENCE[member.id] ?? member.experienceYears;
            const skills = REFERENCE_SKILLS[member.id] ?? member.skills.slice(0, 2);
            const firstTwoAreas = pick(member.areas)
              .split(",")
              .map((a) => a.trim())
              .slice(0, 2)
              .join(", ");

            return (
              <article
                key={member.id}
                className="overflow-hidden rounded-[18px] border border-stone-200 dark:border-white/10 bg-white dark:bg-zinc-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(15,76,92,0.10)]"
              >
                {/* Teal header */}
                <div className="flex items-center gap-[13px] bg-cyan-900 px-6 py-5 text-white">
                  <div className="font-display flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-orange-500 text-[17px] font-bold text-white">
                    {getInitials(pick(member.name))}
                  </div>
                  <div className="min-w-0">
                    <span className="block text-sm text-sky-100">{member.id}</span>
                    <h3 className="font-display truncate text-[17px] leading-[28px] font-bold">
                      {pick(member.name)}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  {/* Verified pill */}
                  <span className="inline-flex items-center gap-[5px] rounded-full bg-green-100 dark:bg-green-500/15 px-2.5 py-1 text-sm font-semibold text-green-800 dark:text-green-400">
                    <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                    {pick({ bn: "যাচাইকৃত", en: "Verified" })}
                  </span>

                  {/* Skill chips */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="rounded-full bg-red-100/80 dark:bg-orange-500/15 px-[9px] py-1 text-[13px] leading-[21px] font-medium text-orange-600 dark:text-orange-400"
                      >
                        {pick(skill)}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 text-[15px] leading-[25px] text-gray-600 dark:text-zinc-400">
                    {locale === "bn"
                      ? `${fmtNum(experience)} বছরের অভিজ্ঞতা · ${firstTwoAreas}`
                      : `${fmtNum(experience)} years of experience · ${firstTwoAreas}`}
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-5 flex items-center gap-2">
                    <Link
                      href={`/team/${member.id}`}
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-xl border border-stone-200 dark:border-white/10 bg-white dark:bg-zinc-900 px-2 py-2 text-[13px] font-semibold text-cyan-900 dark:text-sky-100 transition-colors hover:bg-orange-50/80 dark:hover:bg-white/10"
                    >
                      {pick({ bn: "প্রোফাইল দেখুন", en: "View Profile" })}
                    </Link>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-[9px] rounded-xl bg-cyan-900 px-2 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-cyan-950"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {pick({ bn: "যাচাই করুন", en: "Verify" })}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
