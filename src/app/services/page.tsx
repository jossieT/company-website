import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/services/Hero";
import { ServiceList } from "@/components/services/ServiceList";
import { ComparisonMatrix } from "@/components/services/ComparisonMatrix";
import { TechCredibility } from "@/components/services/TechCredibility";
import { FaqSection } from "@/components/services/FaqSection";

export const metadata = {
  title: "Services | TechCorp",
  description: "Explore our enterprise business systems, custom development, and AI solutions.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ServiceList />
        <ComparisonMatrix />
        <TechCredibility />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
