import { ContactHero } from "@/components/ContactHero";
import { ContactFormSection } from "@/components/ContactFormSection";
import { ContactInfo } from "@/components/ContactInfo";

export const metadata = {
  title: "Contact",
  description: "Initiate a dialogue for your construction or architectural project in Hyderabad.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-limestone">
      <ContactHero />
      <ContactFormSection />
      <ContactInfo />
    </main>
  );
}
