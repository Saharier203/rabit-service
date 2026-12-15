"use client";

import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { useI18n } from "@/lib/i18n/context";
import type { LocalizedText } from "@/types/booking";

const GUARANTEE_SUMMARY: LocalizedText = {
  bn: "কাজ শেষ হওয়ার ৭ দিনের মধ্যে একই সমস্যার পুনরাবৃত্তি হলে সার্ভিস চার্জ ছাড়াই মিস্ত্রি পাঠাব।",
  en: "If the same issue recurs within 7 days of service completion, we will send a technician again with no service charge.",
};

const FAQS: FaqItem[] = [
  {
    q: { bn: "কত দ্রুত মিস্ত্রি পৌঁছাবে?", en: "How quickly will the technician arrive?" },
    a: {
      bn: "ঢাকার তালিকাভুক্ত এলাকায় বুকিং নিশ্চিত হওয়ার পর সাধারণত ২ ঘণ্টার মধ্যে পৌঁছানোর চেষ্টা করি।",
      en: "In listed Dhaka areas, after your booking is confirmed we generally try to reach you within 2 hours.",
    },
  },
  {
    q: { bn: "দাম কীভাবে নির্ধারণ হয়?", en: "How is the price determined?" },
    a: {
      bn: "সার্ভিসের ধরন ও কাজের পরিধি অনুযায়ী আনুমানিক দাম আগেই জানানো হয়। মিস্ত্রি কাজ দেখে চূড়ান্ত দাম নিশ্চিত করেন; কোনো বাড়তি খরচ থাকলে কাজ শুরুর আগেই জানানো হয়।",
      en: "An estimated price is shared upfront based on the service type and scope of work. The technician confirms the final price after inspecting the job, and any extra cost is told before work begins.",
    },
  },
  {
    q: { bn: "৭ দিনের গ্যারান্টি কীভাবে পাব?", en: "How do I get the 7-day guarantee?" },
    a: GUARANTEE_SUMMARY,
  },
  {
    q: { bn: "মিস্ত্রি নিরাপদ ও যাচাইকৃত?", en: "Are technicians safe and verified?" },
    a: {
      bn: "হ্যাঁ। প্রতিটি মিস্ত্রির পরিচয় ও NID যাচাই করা হয়। প্রোফাইলে যাচাইকৃত ব্যাজ দেখে নিশ্চিত হতে পারবেন।",
      en: "Yes. Every technician's identity and NID are verified. You can confirm this from the verified badge on their profile.",
    },
  },
  {
    q: { bn: "কোন মাধ্যমে পেমেন্ট করা যায়?", en: "How can I pay?" },
    a: {
      bn: "কাজ সম্পন্ন হওয়ার পর পেমেন্ট করা যাবে। পেমেন্টের বিস্তারিত বুকিংয়ের সময় আমাদের টিম নিশ্চিত করবে।",
      en: "Payment is made after the work is completed. Our team will confirm the payment details during booking.",
    },
  },
  {
    q: { bn: "যন্ত্রাংশের দাম কি অন্তর্ভুক্ত?", en: "Are parts included in the price?" },
    a: {
      bn: "সাধারণত সার্ভিস চার্জে যন্ত্রাংশের দাম অন্তর্ভুক্ত থাকে না। প্রয়োজনীয় যন্ত্রাংশের দাম কাজ শুরুর আগেই আলাদাভাবে জানানো হয়।",
      en: "Generally, parts are not included in the service charge. Any required parts cost is communicated separately before work begins.",
    },
  },
  {
    q: { bn: "কাজ বাতিল করতে পারব?", en: "Can I cancel the service?" },
    a: {
      bn: "হ্যাঁ, মিস্ত্রি পৌঁছানোর আগে ফোন করে বুকিং বাতিল করা যাবে।",
      en: "Yes, you can cancel your booking by phone before the technician arrives.",
    },
  },
  {
    q: { bn: "জরুরি সেবা রাতে পাওয়া যায়?", en: "Is emergency service available at night?" },
    a: {
      bn: "আমাদের সেবা প্রতিদিন সকাল ৮টা থেকে রাত ১০টা পর্যন্ত। জরুরি প্রয়োজনে এই সময়ের মধ্যে কল করুন।",
      en: "Our service is available daily from 8 AM to 10 PM. For emergencies, please call within these hours.",
    },
  },
];

export function FAQ() {
  const { t } = useI18n();

  return (
    <section className="bg-white py-16 md:py-24 dark:bg-zinc-900" aria-label="Frequently asked questions">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <div className="mx-auto max-w-[672px]">
          <p className="text-[17px] font-bold tracking-[0.04em] text-[var(--accent-badge)]">{t.home.faqEyebrow}</p>
          <h2 className="font-display mt-1 text-[32px] leading-[38px] font-extrabold text-[var(--text-main)] sm:text-[40px] sm:leading-[45px] dark:text-zinc-50">
            {t.home.faqTitle}
          </h2>
          <div className="mt-[42px]">
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}
