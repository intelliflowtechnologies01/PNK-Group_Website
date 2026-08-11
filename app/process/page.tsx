import { ProcessHero } from "@/components/ProcessHero";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ProcessPrinciples } from "@/components/ProcessPrinciples";
import { ProcessFAQ } from "@/components/ProcessFAQ";
import { CallToAction } from "@/components/CallToAction";

export const metadata = {
  title: "Process",
  description: "Our structured methodology for construction execution and handover.",
};

export default function ProcessPage() {
  return (
    <main className="min-h-screen bg-limestone">
      <ProcessHero />
      <ProcessSteps />
      <ProcessPrinciples />
      <ProcessFAQ />
      <CallToAction />
    </main>
  );
}
