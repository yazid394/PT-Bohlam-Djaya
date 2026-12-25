"use client";

import { useCallback, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { VelocityMarquee } from "@/components/VelocityMarquee";
import { WorkflowBento } from "@/components/WorkflowBento";
import { ProductsShowcase } from "@/components/ProductsShowcase";
import { PricingSection } from "@/components/PricingSection";
import { FoundersSection } from "@/components/FoundersSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedPackageId, setSelectedPackageId] = useState<string | undefined>(undefined);
  const [selectionTimestamp, setSelectionTimestamp] = useState<number>(0);

  const handleSelectPackage = useCallback((packageId: string) => {
    setSelectedPackageId(packageId);
    setSelectionTimestamp(Date.now());
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <VelocityMarquee />
        <WorkflowBento />
        <ProductsShowcase />
        <PricingSection onSelectPackage={handleSelectPackage} />
        <FoundersSection />
        <ContactSection
          selectedPackageId={selectedPackageId}
          selectionTimestamp={selectionTimestamp}
        />
      </main>
      <Footer />
    </>
  );
}
