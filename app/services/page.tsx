import { ServicesHero } from "@/components/ServicesHero";
import { ServiceQuickNav } from "@/components/services/ServiceQuickNav";
import { ResidentialSection } from "@/components/services/ResidentialSection";
import { CommercialSection } from "@/components/services/CommercialSection";
import { TurnkeySection } from "@/components/services/TurnkeySection";
import { SpecializedOfferings } from "@/components/SpecializedOfferings";
import { ServiceStandards } from "@/components/ServiceStandards";
import { CallToAction } from "@/components/CallToAction";

export const metadata = {
  title: "Services",
  description: "Comprehensive construction and architectural services in Hyderabad — residential, commercial, turnkey, and specialized civil works.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-limestone">
      <ServicesHero />
      <ServiceQuickNav />
      <ResidentialSection />
      <CommercialSection />
      <TurnkeySection />
      <SpecializedOfferings />
      <ServiceStandards />
      <CallToAction />
    </main>
  );
}
