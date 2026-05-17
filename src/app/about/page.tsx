import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutHero } from "@/components/about/AboutHero";
import { MissionSection } from "@/components/about/MissionSection";
import { TeamSection } from "@/components/about/TeamSection";
import { ProcessSection } from "@/components/about/ProcessSection";
import { ValuesSection } from "@/components/about/ValuesSection";

export const metadata = {
  title: "About Us | TechCorp",
  description: "Learn about our mission, our team, and our engineering methodology.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <AboutHero />
        <MissionSection />
        <TeamSection />
        <ProcessSection />
        <ValuesSection />
      </main>
      <Footer />
    </>
  );
}
