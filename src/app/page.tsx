import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedSection } from "@/components/sections/FeaturedSection";
import { OverviewSection } from "@/components/sections/OverviewSection";
import { CareerSection } from "@/components/sections/CareerSection";
import { CurriculumSection } from "@/components/sections/CurriculumSection";
import { ProjectBuildSection } from "@/components/sections/ProjectBuildSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { StudentShowcaseSection } from "@/components/sections/StudentShowcaseSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { InstructorSection } from "@/components/sections/InstructorSection";
import { StarterKitSection } from "@/components/sections/StarterKitSection";
import { CommunitySection } from "@/components/sections/CommunitySection";
import { FaqSection } from "@/components/sections/FaqSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedSection />
      <OverviewSection />
      <CareerSection />
      <CurriculumSection />
      <ProjectBuildSection />
      <ProcessSection />
      <StudentShowcaseSection />
      <TestimonialsSection />
      <PricingSection />
      <StatsSection />
      <InstructorSection />
      <StarterKitSection />
      <CommunitySection />
      <FaqSection />
    </>
  );
}
