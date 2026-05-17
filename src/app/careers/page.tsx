import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CareersHero } from "@/components/careers/CareersHero";
import { PerksSection } from "@/components/careers/PerksSection";
import { CultureSection } from "@/components/careers/CultureSection";
import { OpenRoles } from "@/components/careers/OpenRoles";

export const metadata = {
  title: "Careers | TechCorp",
  description: "Join our elite engineering and operations team and build the future of systems.",
};

export default function CareersPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <CareersHero />
        <PerksSection />
        <CultureSection />
        <OpenRoles />
      </main>
      <Footer />
    </>
  );
}
