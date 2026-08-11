import { ProjectsHero } from "@/components/ProjectsHero";
import { ProjectMetrics } from "@/components/ProjectMetrics";
import { ProjectGallery } from "@/components/ProjectGallery";
import { CallToAction } from "@/components/CallToAction";

export const metadata = {
  title: "Projects",
  description: "A portfolio of our executed construction and architectural projects in Hyderabad.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-limestone">
      <ProjectsHero />
      <ProjectMetrics />
      <ProjectGallery />
      <CallToAction />
    </main>
  );
}
