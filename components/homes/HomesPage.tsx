"use client";

import { AppNav } from "@/components/layout/AppNav";
import { PageFooter } from "@/components/layout/PageFooter";
import { HomesHero } from "@/components/homes/HomesHero";
import { ListingsSection } from "@/components/homes/ListingsSection";
import { MapViewCTA } from "@/components/homes/MapViewCTA";
import { SupportFAB } from "@/components/homes/SupportFAB";

export function HomesPage() {
  return (
    <>
      <AppNav variant="grouped" />
      <HomesHero />
      <ListingsSection />
      <MapViewCTA />
      <PageFooter namespace="homesPage.footer" highlight="realEstate" />
      <SupportFAB />
    </>
  );
}
