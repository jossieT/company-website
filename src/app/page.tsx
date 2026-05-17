import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { LogoCarousel } from "@/components/sections/LogoCarousel";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { AiSolutions } from "@/components/sections/AiSolutions";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBanner } from "@/components/sections/CtaBanner";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <LogoCarousel />
        <ServicesOverview />
        <AiSolutions />
        <FeaturedProjects />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
