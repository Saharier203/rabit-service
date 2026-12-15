import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { ServicesSection } from "@/components/landing/ServicesSection";
import { AudienceSplit } from "@/components/landing/AudienceSplit";
import { ProcessTimeline } from "@/components/landing/ProcessTimeline";
import { FaqAndFooter } from "@/components/landing/FaqAndFooter";

export const metadata: Metadata = {
  title: "Cliqsan — Websites That Turn Clicks Into Customers",
  description:
    "Web design & development, performance marketing, brand systems and conversion optimization for D2C, eCommerce and B2B brands.",
};

/**
 * Cliqsan-inspired landing page (standalone route, outside the Rabbit
 * Service public layout). Poppins 400–700 is loaded in the root layout;
 * applied here via --font-poppins without changing the global font stack.
 */
export default function LandingPage() {
  return (
    <div
      className="min-h-screen bg-white text-coal antialiased"
      style={{ fontFamily: "var(--font-poppins), system-ui, sans-serif" }}
    >
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <AudienceSplit />
        <ProcessTimeline />
        <FaqAndFooter />
      </main>
    </div>
  );
}
