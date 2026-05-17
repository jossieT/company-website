import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectsHero } from "@/components/projects/ProjectsHero";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { OutcomesBanner } from "@/components/projects/OutcomesBanner";

export const metadata = {
  title: "Projects & Impact | TechCorp",
  description: "View our portfolio of enterprise systems and measurable business outcomes.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <ProjectsHero />
        <FeaturedProject />
        <ProjectGrid />
        <OutcomesBanner />
      </main>
      <Footer />
    </>
  );
}
