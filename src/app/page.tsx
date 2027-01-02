"use client";

import { useCallback, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { VelocityMarquee } from "@/components/VelocityMarquee";
import { WorkflowBento } from "@/components/WorkflowBento";
import { ProductsShowcase } from "@/components/ProductsShowcase";
import { PricingSection } from "@/components/PricingSection";
import { BudgetEstimator, type BudgetEstimatePrefill } from "@/components/BudgetEstimator";
import { FoundersSection } from "@/components/FoundersSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedPackageId, setSelectedPackageId] = useState<string | undefined>(undefined);
  const [selectionTimestamp, setSelectionTimestamp] = useState<number>(0);
  const [estimatePrefill, setEstimatePrefill] = useState<BudgetEstimatePrefill | null>(null);
  const [estimateTimestamp, setEstimateTimestamp] = useState<number>(0);

  const handleSelectPackage = useCallback((packageId: string) => {
    setSelectedPackageId(packageId);
    setSelectionTimestamp(Date.now());
  }, []);

  const handleApplyEstimate = useCallback((prefill: BudgetEstimatePrefill) => {
    setEstimatePrefill(prefill);
    setEstimateTimestamp(Date.now());
    // scroll to contact
    window.setTimeout(() => {
      const el = document.querySelector("#kontak");
      if (el instanceof HTMLElement) {
        const top = el.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      } else {
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 120);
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
        <BudgetEstimator onApply={handleApplyEstimate} />
        <FoundersSection />
        <ContactSection
          selectedPackageId={selectedPackageId}
          selectionTimestamp={selectionTimestamp}
          estimatePrefill={estimatePrefill}
          estimateTimestamp={estimateTimestamp}
        />
      </main>
      <Footer />
    </>
  );
}
