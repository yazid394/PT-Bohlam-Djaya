"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { WaveDivider } from "@/components/layout/WaveDivider";
import { IntroCurtain } from "@/components/motion/IntroCurtain";
import { Hero } from "@/components/sections/Hero";
import { MarqueeTicker } from "@/components/sections/MarqueeTicker";
import { EcosystemPipeline } from "@/components/sections/EcosystemPipeline";
import { AboutCompany } from "@/components/sections/AboutCompany";
import { BusinessPillars } from "@/components/sections/BusinessPillars";
import { PartnerSegments } from "@/components/sections/PartnerSegments";
import { FounderSpotlight } from "@/components/sections/FounderSpotlight";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { TrustSection } from "@/components/sections/TrustSection";
import { ScopeEstimator, type EstimatorPrefill } from "@/components/sections/ScopeEstimator";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactRFQ, type RFQPrefill } from "@/components/sections/ContactRFQ";
import { ProfilePdfModal } from "@/components/sections/ProfilePdfModal";
import { id } from "@/data/dictionaries/id";
import { en } from "@/data/dictionaries/en";
import type { Locale } from "@/types";

const dictionaries = { id, en } as const;

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("id");
  const [pdfOpen, setPdfOpen] = useState(false);
  const [prefill, setPrefill] = useState<RFQPrefill | null>(null);
  const [prefillKey, setPrefillKey] = useState(0);
  const dict = dictionaries[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const handleEstimatorApply = (p: EstimatorPrefill) => {
    setPrefill({
      service: p.service,
      timeline: p.timeline,
      message: p.message,
      unitCount: p.unitCount,
      mode: p.mode,
      source: "scope-estimator",
    });
    setPrefillKey((k) => k + 1);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <IntroCurtain />
      <ScrollProgress />
      <Navbar dict={dict} locale={locale} onLocaleChange={setLocale} />
      <main>
        <Hero dict={dict} />

        <WaveDivider from="dark" to="light" />
        <MarqueeTicker dict={dict} />
        <EcosystemPipeline dict={dict} />
        <AboutCompany dict={dict} locale={locale} />
        <BusinessPillars dict={dict} />
        <PartnerSegments dict={dict} />

        <WaveDivider from="light" to="dark" />
        <FounderSpotlight dict={dict} />

        <WaveDivider from="dark" to="light" />
        <CaseStudies dict={dict} />
        <TrustSection dict={dict} />

        <WaveDivider from="light" to="light" />
        <ScopeEstimator dict={dict} onApply={handleEstimatorApply} />
        <FaqSection dict={dict} onOpenPdf={() => setPdfOpen(true)} />
        <ContactRFQ dict={dict} locale={locale} prefill={prefill} prefillKey={prefillKey} />

        <WaveDivider from="light" to="dark" />
      </main>
      <Footer dict={dict} locale={locale} onLocaleChange={setLocale} />
      <ProfilePdfModal dict={dict} locale={locale} open={pdfOpen} onClose={() => setPdfOpen(false)} />
    </>
  );
}
