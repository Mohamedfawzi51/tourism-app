import { AppNav } from "@/components/layout/AppNav";
import { Hero } from "@/components/home/Hero";
import { PopularAreas } from "@/components/home/PopularAreas";
import { FeaturedRealEstate } from "@/components/home/FeaturedRealEstate";
import { JobsMarketplace } from "@/components/home/JobsMarketplace";
import { EventsSection } from "@/components/home/EventsSection";
import { Footer } from "@/components/home/Footer";

export default function HomePage() {
  return (
    <>
      <AppNav />
      <main>
        <Hero />
        <PopularAreas />
        <FeaturedRealEstate />
        <JobsMarketplace />
        <EventsSection />
      </main>
      <Footer />
    </>
  );
}
