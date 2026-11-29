import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { AwarenessSection } from "@/components/home/Awareness";
import { BackToSchool, BrandHook, BundlesSection, CollectionsSection, EducatorSection, InteractiveSection, NewPublications, NewsletterSection, ParentSection, PartnershipSection, ShopByLevel, ShopByStream } from "@/components/home/Sections";
import { FeaturedMathSection, FeaturedScienceSection, LearningCycleSection, RoadmapSection } from "@/components/home/HomeLearning";

export const metadata: Metadata = {
  title: { absolute: "BIJAK Production — Big Dreams Begin with Smart Learning" },
  description: "Mathematics and Science books, previews and interactive activities from kindergarten to Form 5. Learn Smarter. Think Deeper. Build the Future.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <BrandHook />
      <BackToSchool />
      <ShopByStream />
      <ShopByLevel />
      <AwarenessSection />
      <FeaturedMathSection />
      <FeaturedScienceSection />
      <RoadmapSection />
      <LearningCycleSection />
      <InteractiveSection />
      <CollectionsSection />
      <NewPublications />
      <ParentSection />
      <EducatorSection />
      <BundlesSection />
      <PartnershipSection />
      <NewsletterSection />
    </>
  );
}
