"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { WaveDivider } from "@/components/layout/WaveDivider";
import { IntroCurtain } from "@/components/motion/IntroCurtain";
import { Hero } from "@/components/sections/Hero";
import { AboutCompany } from "@/components/sections/AboutCompany";
import { BusinessPillars } from "@/components/sections/BusinessPillars";
import { FounderSpotlight } from "@/components/sections/FounderSpotlight";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { TrustSection } from "@/components/sections/TrustSection";
import { ContactRFQ } from "@/components/sections/ContactRFQ";
import { ProfilePdfModal } from "@/components/sections/ProfilePdfModal";
import { id } from "@/data/dictionaries/id";
import { en } from "@/data/dictionaries/en";
import type { Locale } from "@/types";

const dictionaries = { id, en } as const;

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("id");
  const dict = dictionaries[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <>
      <IntroCurtain />
      <ScrollProgress />
      <Navbar dict={dict} locale={locale} onLocaleChange={setLocale} />
      <main>
        <Hero dict={dict} />

        <WaveDivider from="dark" to="light" />
        <AboutCompany dict={dict} locale={locale} />
        <BusinessPillars dict={dict} />

        <WaveDivider from="light" to="dark" />
        <FounderSpotlight dict={dict} />

        <WaveDivider from="dark" to="light" />
        <CaseStudies dict={dict} />
        <TrustSection dict={dict} />

        <section className="bg-mist px-6 pb-4 sm:px-8">
          <div className="mx-auto flex max-w-7xl justify-start">
            <ProfilePdfModal dict={dict} locale={locale} />
          </div>
        </section>

        <ContactRFQ dict={dict} locale={locale} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
