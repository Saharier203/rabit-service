import { FAQ } from "@/components/FAQ";
import { FeatureShowcase } from "@/components/FeatureShowcase";
import { FeaturesGrid } from "@/components/FeaturesGrid";
import { Hero } from "@/components/Hero";
import { Pricing } from "@/components/Pricing";
import { SocialProof } from "@/components/SocialProof";
import { CoverageMapSection } from "@/components/home/CoverageMapSection";
import { HomeTeamSection } from "@/components/home/HomeTeamSection";
import { PriceEstimator } from "@/components/home/PriceEstimator";

export default function HomePage() {
  return (
    <div className="bg-white dark:bg-zinc-900">
      <Hero />
      <SocialProof />
      <FeaturesGrid />
      <FeatureShowcase />

      {/* Price estimator */}
      <section className="bg-white py-16 md:py-24 dark:bg-zinc-900">
        <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
          <PriceEstimator />
        </div>
      </section>

      <Pricing />
      <HomeTeamSection />
      <CoverageMapSection />
      <FAQ />
    </div>
  );
}
