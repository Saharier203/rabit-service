import type { LocalizedText } from "@/types/booking";

export const SITE_CONFIG = {
  isDemo: true,
  brandName: "Rabbit Service",
  category: {
    en: "Home Maintenance & Property Solutions",
    bn: "মেরামত • রক্ষণাবেক্ষণ • নির্মাণ কারিগরি সেবা",
  } satisfies LocalizedText,
  heading: {
    en: "Complete Home & Property Solutions",
    bn: "আপনার প্রপার্টি, আমাদের সম্পূর্ণ দায়িত্ব",
  } satisfies LocalizedText,
  taglines: [
    "আপনার প্রয়োজনে, আমরা হাজির",
    "Your Home, Our Responsibility",
    "One Call. Complete Property Solutions",
    "Everything Your Home Needs.",
  ],
  demoNotice: {
    bn: "নমুনা মূল্য ও ডেমো প্রোফাইল প্রদর্শিত | মেরামত • রক্ষণাবেক্ষণ • নির্মাণ কারিগরি সেবা | ৫ দিনের ফ্রি সার্ভিস গ্যারান্টি",
    en: "Sample prices & demo profiles shown | Repair • Maintenance • Technical Construction | 5-Day Free Service Guarantee",
  } satisfies LocalizedText,
  // Demo contact details — pending final owner confirmation
  contact: {
    isDemo: true,
    phoneDisplay: "01712-345678",
    phoneHref: "tel:+8801712345678",
    whatsappHref: "https://wa.me/8801712345678",
    email: "info@rabbitservice.bd",
    address: {
      bn: "রামপুরা, ঢাকা-১২১৯ (ডেমো অফিস ঠিকানা)",
      en: "Rampura, Dhaka-1219 (Demo Office Address)",
    } satisfies LocalizedText,
    hours: {
      bn: "প্রতিদিন সকাল ৮টা – রাত ১০টা",
      en: "Daily 8:00 AM – 10:00 PM",
    } satisfies LocalizedText,
    coverageAreas: [
      { bn: "রামপুরা", en: "Rampura" },
      { bn: "বাড্ডা", en: "Badda" },
      { bn: "বনশ্রী", en: "Banasree" },
      { bn: "মিরপুর", en: "Mirpur" },
      { bn: "উত্তরা", en: "Uttara" },
      { bn: "ধানমন্ডি", en: "Dhanmondi" },
      { bn: "গুলশান", en: "Gulshan" },
      { bn: "মোহাম্মদপুর", en: "Mohammadpur" },
      { bn: "হাজী", en: "Hazi" },
      { bn: "খিলগাঁও", en: "Khilgaon" },
    ],
  },
  guarantee: {
    title: {
      bn: "৫ দিনের ফ্রি সার্ভিস গ্যারান্টি",
      en: "5-Day Free Service Guarantee",
    } satisfies LocalizedText,
    summary: {
      bn: "কাজ শেষ হওয়ার ৫ দিনের মধ্যে একই সমস্যা পুনরায় দেখা দিলে Rabbit Service কোনো লেবার চার্জ ছাড়াই ফলো-আপ সার্ভিস দেবে (শর্তসাপেক্ষে)।",
      en: "If the same issue recurs within five days of service completion, provided it is not caused by an accident, misuse or external damage, Rabbit Service will provide a follow-up service free of labour charges.",
    } satisfies LocalizedText,
    terms: [
      {
        bn: "এই গ্যারান্টি শুধুমাত্র টেকনিশিয়ানের লেবার চার্জের ক্ষেত্রে প্রযোজ্য।",
        en: "The guarantee covers technician labour charges only.",
      },
      {
        bn: "প্রয়োজনীয় যেকোনো পার্টস বা মালামালের মূল্য আলাদাভাবে প্রযোজ্য হবে।",
        en: "Any replacement parts or materials required will be charged separately.",
      },
      {
        bn: "টেকনিশিয়ানের যাতায়াত খরচ গ্রাহককে বহন করতে হবে।",
        en: "Technician transportation costs will be the customer's responsibility.",
      },
      {
        bn: "এই গ্যারান্টি শুধুমাত্র মূল সার্ভিসের সময় রিপোর্ট করা একই সমস্যার জন্য প্রযোজ্য।",
        en: "This guarantee applies only to the same issue reported during the original service.",
      },
    ],
  },
} as const;
