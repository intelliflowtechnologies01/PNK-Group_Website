import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Star, MapPin, Building2, Wrench, PenTool } from "lucide-react";

import { HeroSplit } from "@/components/HeroSplit";
import { CredibilityBanner } from "@/components/CredibilityBanner";
import { PhilosophySection } from "@/components/PhilosophySection";
import { PhilosophyCTA } from "@/components/PhilosophyCTA";
import { PlanningSection } from "@/components/PlanningSection";
import { ProjectCollage } from "@/components/ProjectCollage";
import { CostCalculator } from "@/components/CostCalculator";
import { ExecutionJourney } from "@/components/ExecutionJourney";
import { QualityBanner } from "@/components/QualityBanner";
import { TestimonialSection } from "@/components/TestimonialSection";
import { LocalPresence } from "@/components/LocalPresence";
import { CallToAction } from "@/components/CallToAction";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Full-screen premium hero */}
      <HeroSplit />
      
      {/* 2. Official Credibility & Stats */}
      <CredibilityBanner />

      {/* 3. Philosophy section */}
      <PhilosophySection />

      {/* 3b. Subtle CTA with premium background */}
      <PhilosophyCTA />

      {/* 4. Service-path selector */}
      <PlanningSection />

      {/* 5. Featured projects */}
      <ProjectCollage />
      
      {/* Interactive Cost Calculator */}
      <CostCalculator />

      {/* 6. The PNK execution journey */}
      <ExecutionJourney />

      {/* 7. Quality and clarity banner */}
      <QualityBanner />

      {/* 8. Verified review story */}
      <TestimonialSection />

      {/* 9. Local trust block */}
      <LocalPresence />

      {/* 10. Final conversion panel */}
      <CallToAction />
    </div>
  );
}
