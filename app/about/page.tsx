import { AboutHero } from "@/components/AboutHero";
import { AboutStory } from "@/components/AboutStory";
import { AboutPrinciples } from "@/components/AboutPrinciples";
import { CallToAction } from "@/components/CallToAction";

export const metadata = {
  title: "About",
  description: "The team, principles, and story behind PNK Constructions.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-limestone">
      <AboutHero />
      <AboutStory />
      <AboutPrinciples />
      <CallToAction />
    </main>
  );
}
