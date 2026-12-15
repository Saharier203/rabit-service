"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  HardHat,
  Home,
  Mail,
  MapPin,
  Phone,
  SearchCheck,
  Send,
  ShieldCheck,
} from "lucide-react";
import { TurnstileWidget } from "@/components/booking/TurnstileWidget";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { getServiceBySlug, SERVICE_CATEGORIES, SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { isValidBdPhone, normalizeBdPhone } from "@/lib/phone";
import { useI18n } from "@/lib/i18n/context";
import type { PropertyType, ServiceCategoryId } from "@/types/booking";

function createIdempotencyKey(): string {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function BookingWizard() {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("service") || "";
  const initialArea = searchParams.get("area") || "";
  const preselected = getServiceBySlug(initialSlug);

  const { locale, t, pick } = useI18n();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [propertyType, setPropertyType] = useState<PropertyType>(
    preselected?.propertyTypes[0] || "residential"
  );
  const [categoryId, setCategoryId] = useState<ServiceCategoryId>(
    preselected?.categoryId || "home-repair-care"
  );
  const [serviceSlug, setServiceSlug] = useState<string>(
    preselected?.slug || SERVICES[0].slug
  );

  const [propertyAddress, setPropertyAddress] = useState("");
  const [preferredSchedule, setPreferredSchedule] = useState("");
  const [issueDescription, setIssueDescription] = useState("");

  useEffect(() => {
    if (initialArea) {
      setPropertyAddress((prev) => (prev.trim() === "" ? initialArea : prev));
    }
  }, [initialArea]);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  const [idempotencyKey, setIdempotencyKey] = useState("");

  useEffect(() => {
    setIdempotencyKey(createIdempotencyKey());
  }, []);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdBooking, setCreatedBooking] = useState<{
    booking_id: string;
    status: string;
    service_name: string;
  } | null>(null);

  const categoryServices = useMemo(
    () => SERVICES.filter((s) => s.categoryId === categoryId),
    [categoryId]
  );

  const selectedService = getServiceBySlug(serviceSlug) || categoryServices[0];

  const handleCategoryChange = (nextCat: ServiceCategoryId) => {
    setCategoryId(nextCat);
    const firstInCat = SERVICES.find((s) => s.categoryId === nextCat);
    if (firstInCat) setServiceSlug(firstInCat.slug);
  };

  const handleNextFromStep1 = () => {
    setErrorMsg(null);
    setStep(2);
  };

  const handleNextFromStep2 = () => {
    if (propertyAddress.trim().length < 5) {
      setErrorMsg(
        locale === "bn"
          ? "অনুগ্রহ করে প্রপার্টির পূর্ণ ঠিকানা লিখুন।"
          : "Please enter a complete property address."
      );
      return;
    }
    if (preferredSchedule.trim().length < 2) {
      setErrorMsg(
        locale === "bn"
          ? "অনুগ্রহ করে পছন্দের তারিখ ও সময় উল্লেখ করুন।"
          : "Please provide a preferred date or time."
      );
      return;
    }
    if (issueDescription.trim().length < 5) {
      setErrorMsg(
        locale === "bn"
          ? "অনুগ্রহ করে সমস্যার সংক্ষিপ্ত বিবরণ দিন।"
          : "Please briefly describe the issue or required work."
      );
      return;
    }
    setErrorMsg(null);
    setStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (customerName.trim().length < 2) {
      setErrorMsg(
        locale === "bn" ? "অনুগ্রহ করে আপনার নাম লিখুন।" : "Please enter your full name."
      );
      return;
    }
    if (!isValidBdPhone(phone)) {
      setErrorMsg(
        locale === "bn"
          ? "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 01712345678)।"
          : "Enter a valid 11-digit Bangladeshi mobile number (01XXXXXXXXX)."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          property_type: propertyType,
          service_slug: selectedService.slug,
          customer_name: customerName.trim(),
          phone: normalizeBdPhone(phone),
          email: email.trim(),
          property_address: propertyAddress.trim(),
          preferred_schedule: preferredSchedule.trim(),
          issue_description: issueDescription.trim(),
          idempotency_key: idempotencyKey,
          source_locale: locale,
          website,
          turnstile_token: turnstileToken,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Booking submission failed. Please try again.");
        return;
      }

      setCreatedBooking(data);
    } catch {
      setErrorMsg(
        locale === "bn"
          ? "নেটওয়ার্ক সমস্যার কারণে বুকিং জমা দেওয়া যায়নি। আবার চেষ্টা করুন।"
          : "Network error while submitting booking. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForAnother = () => {
    setCreatedBooking(null);
    setStep(1);
    setPropertyAddress("");
    setPreferredSchedule("");
    setIssueDescription("");
    setErrorMsg(null);
    setIdempotencyKey(createIdempotencyKey());
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold tracking-wider text-[#5B14E6] uppercase dark:text-violet-300">
          {t.booking.eyebrow}
        </p>
        <h1 className="font-display mt-1 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {t.booking.title}
        </h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">{t.booking.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Main Interactive Wizard */}
        <div className="lg:col-span-8">
          {createdBooking ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl border border-emerald-300 bg-[var(--bg-surface)] p-6 shadow-lg sm:p-8 dark:border-emerald-800"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </div>
              <h2 className="font-display mt-4 text-2xl font-bold text-[var(--text-primary)]">
                {t.booking.successTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {t.booking.successMessage}
              </p>

              <div className="mt-6 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-5">
                <p className="text-xs font-semibold text-[var(--text-muted)]">
                  {t.booking.bookingIdLabel}
                </p>
                <p className="font-display mt-1 text-3xl font-bold tracking-wide text-[#5B14E6] dark:text-violet-300">
                  {createdBooking.booking_id}
                </p>
                <p className="mt-2 text-xs text-[var(--text-muted)]">
                  {pick(selectedService.title)} • {t.statuses.Pending}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/track-booking?id=${encodeURIComponent(createdBooking.booking_id)}`}
                  className="rabbit-btn text-sm"
                >
                  <SearchCheck className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                  <span>{t.booking.trackYourBooking}</span>
                </Link>
                <button
                  type="button"
                  onClick={resetForAnother}
                  className="rabbit-btn-outline text-sm"
                >
                  <CalendarCheck className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                  <span>{t.booking.bookAnother}</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-md sm:p-8">
              {/* Modern Progress Bar & Stepper */}
              <div className="mb-7">
                <div className="mb-3 flex items-center justify-between gap-2">
                  {[
                    { num: 1 as const, label: t.booking.step1 },
                    { num: 2 as const, label: t.booking.step2 },
                    { num: 3 as const, label: t.booking.step3 },
                  ].map((s) => (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => s.num < step && setStep(s.num)}
                      className={`flex items-center gap-2 text-left transition-opacity ${
                        s.num <= step ? "opacity-100" : "opacity-55"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-colors ${
                          step === s.num
                            ? "bg-[#5B14E6] text-white shadow-sm"
                            : step > s.num
                              ? "bg-emerald-600 text-white"
                              : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                        }`}
                      >
                        {step > s.num ? "✓" : s.num}
                      </span>
                      <span className="hidden text-xs font-bold text-[var(--text-primary)] sm:inline">
                        {s.label}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-[#5B14E6] to-violet-400 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: `${(step / 3) * 100}%` }}
                  />
                </div>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mb-5 rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"
                >
                  {errorMsg}
                </div>
              )}

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="mb-2.5 block text-sm font-bold text-[var(--text-primary)]">
                        {t.booking.selectPropertyType} *
                      </label>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {(
                          [
                            { id: "residential", icon: Home },
                            { id: "commercial", icon: Building2 },
                            { id: "new-construction", icon: HardHat },
                          ] as const
                        ).map((pt) => {
                          const Icon = pt.icon;
                          const active = propertyType === pt.id;
                          return (
                            <button
                              key={pt.id}
                              type="button"
                              onClick={() => setPropertyType(pt.id)}
                              className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3.5 text-left text-xs font-semibold transition-all ${
                                active
                                  ? "border-[#5B14E6] bg-[#5B14E6] text-white shadow-sm"
                                  : "border-[var(--border-color)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                              }`}
                            >
                              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>{t.propertyTypes[pt.id]}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="mb-2.5 block text-sm font-bold text-[var(--text-primary)]">
                        {t.booking.selectCategory} *
                      </label>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {SERVICE_CATEGORIES.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => handleCategoryChange(cat.id)}
                            className={`rounded-2xl border p-3.5 text-left transition-all ${
                              categoryId === cat.id
                                ? "border-[#5B14E6] bg-[var(--bg-subtle)] ring-1 ring-[#5B14E6]"
                                : "border-[var(--border-color)] bg-[var(--bg-page)] hover:bg-[var(--bg-subtle)]/50"
                            }`}
                          >
                            <span className="block text-[10px] font-bold text-[#5B14E6] dark:text-violet-300">
                              CAT {cat.code}
                            </span>
                            <span className="mt-0.5 block text-xs font-bold text-[var(--text-primary)]">
                              {pick(cat.title)}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-2.5 block text-sm font-bold text-[var(--text-primary)]">
                        {t.booking.selectService} ({categoryServices.length}) *
                      </label>
                      <div className="grid max-h-80 grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
                        {categoryServices.map((srv) => {
                          const active = selectedService.slug === srv.slug;
                          return (
                            <button
                              key={srv.slug}
                              type="button"
                              onClick={() => setServiceSlug(srv.slug)}
                              className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                                active
                                  ? "border-[#5B14E6] bg-[var(--bg-subtle)] ring-1 ring-[#5B14E6]"
                                  : "border-[var(--border-color)] bg-[var(--bg-page)] hover:bg-[var(--bg-subtle)]/50"
                              }`}
                            >
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-surface)] text-[#5B14E6] shadow-xs dark:text-violet-300">
                                <ServiceIcon name={srv.iconName} className="h-4 w-4" />
                              </div>
                              <div>
                                <span className="block text-xs font-bold text-[var(--text-primary)]">
                                  {pick(srv.title)}
                                </span>
                                <span className="mt-1 block text-[11px] font-semibold text-[#5B14E6] dark:text-violet-300">
                                  {t.common.startingFrom} {srv.demoStartingPriceBdt}{" "}
                                  {SITE_CONFIG.isDemo ? t.common.demoLabel : ""}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={handleNextFromStep1}
                        className="rabbit-btn text-sm"
                      >
                        <span>{t.common.nextStep}</span>
                        <ArrowRight className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div>
                      <label
                        htmlFor="property-address"
                        className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
                      >
                        {t.booking.propertyAddressLabel} *
                      </label>
                      <input
                        id="property-address"
                        type="text"
                        required
                        value={propertyAddress}
                        onChange={(e) => setPropertyAddress(e.target.value)}
                        placeholder={t.booking.propertyAddressPlaceholder}
                        className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-primary)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="preferred-schedule"
                        className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
                      >
                        {t.booking.preferredScheduleLabel} *
                      </label>
                      <input
                        id="preferred-schedule"
                        type="text"
                        required
                        value={preferredSchedule}
                        onChange={(e) => setPreferredSchedule(e.target.value)}
                        placeholder={t.booking.preferredSchedulePlaceholder}
                        className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-primary)]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="issue-description"
                        className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
                      >
                        {t.booking.issueDescriptionLabel} *
                      </label>
                      <textarea
                        id="issue-description"
                        rows={4}
                        required
                        value={issueDescription}
                        onChange={(e) => setIssueDescription(e.target.value)}
                        placeholder={t.booking.issueDescriptionPlaceholder}
                        className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-primary)]"
                      />
                    </div>

                    <TurnstileWidget onToken={setTurnstileToken} />

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="rabbit-btn-outline text-sm"
                      >
                        <ArrowLeft className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                        <span>{t.common.back}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNextFromStep2}
                        className="rabbit-btn text-sm"
                      >
                        <span>{t.common.nextStep}</span>
                        <ArrowRight className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.form
                    key="step-3"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    {/* Honeypot field — hidden from real users */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="booking-website">Website</label>
                      <input
                        id="booking-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="customer-name"
                          className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
                        >
                          {t.booking.customerNameLabel} *
                        </label>
                        <input
                          id="customer-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder={t.booking.customerNamePlaceholder}
                          className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-primary)]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="customer-phone"
                          className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
                        >
                          {t.booking.phoneLabel} *
                        </label>
                        <input
                          id="customer-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={t.booking.phonePlaceholder}
                          className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-primary)]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="customer-email"
                        className="mb-1.5 block text-sm font-semibold text-[var(--text-primary)]"
                      >
                        {t.booking.emailLabel}{" "}
                        <span className="text-xs font-normal text-[var(--text-muted)]">
                          {t.booking.optional}
                        </span>
                      </label>
                      <input
                        id="customer-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.booking.emailPlaceholder}
                        className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] px-4 py-3 text-sm text-[var(--text-primary)]"
                      />
                    </div>

                    <TurnstileWidget onToken={setTurnstileToken} />

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="rabbit-btn-outline text-sm"
                      >
                        <ArrowLeft className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                        <span>{t.common.back}</span>
                      </button>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="rabbit-btn text-sm disabled:opacity-60"
                      >
                        <span>{submitting ? t.common.submitting : t.common.submitBooking}</span>
                        <Send className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Sticky Live Summary + Direct Contact Sidebar */}
        <aside className="space-y-5 lg:col-span-4">
          {!createdBooking && (
            <div className="rounded-3xl border border-[#5B14E6]/25 bg-[var(--bg-subtle)] p-5 shadow-xs">
              <p className="text-[11px] font-bold tracking-wider text-[#5B14E6] uppercase dark:text-violet-300">
                {t.booking.reviewTitle}
              </p>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5B14E6] text-white">
                  <ServiceIcon name={selectedService.iconName} className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    {pick(selectedService.title)}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {t.propertyTypes[propertyType]}
                  </p>
                </div>
              </div>
              {(propertyAddress || preferredSchedule) && (
                <div className="mt-4 space-y-1.5 border-t border-[var(--border-color)] pt-3 text-xs text-[var(--text-muted)]">
                  {propertyAddress && (
                    <p>
                      <strong className="text-[var(--text-primary)]">Address:</strong>{" "}
                      {propertyAddress}
                    </p>
                  )}
                  {preferredSchedule && (
                    <p>
                      <strong className="text-[var(--text-primary)]">Schedule:</strong>{" "}
                      {preferredSchedule}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {t.booking.directContactTitle}
            </h2>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#5B14E6]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[var(--text-muted)]">{t.nav.callForService}</p>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="font-bold text-[var(--text-primary)]"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#5B14E6]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[var(--text-muted)]">Email</p>
                  <p className="font-semibold text-[var(--text-primary)]">
                    {SITE_CONFIG.contact.email}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5B14E6]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[var(--text-muted)]">Office</p>
                  <p className="font-medium text-[var(--text-primary)]">
                    {pick(SITE_CONFIG.contact.address)}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#5B14E6]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[var(--text-muted)]">Hours</p>
                  <p className="font-medium text-[var(--text-primary)]">
                    {pick(SITE_CONFIG.contact.hours)}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-3xl bg-[#0E1428] p-6 text-white">
            <div className="flex items-center gap-2 text-violet-300">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-base font-bold">
                {pick(SITE_CONFIG.guarantee.title)}
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {pick(SITE_CONFIG.guarantee.summary)}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
