import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export function createMetadata({
  title,
  description,
}: {
  title: string;
  description: string;
}): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    applicationName: siteConfig.name,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title,
      description,
      url: siteConfig.url,
      siteName: siteConfig.name,
      locale: "id_ID",
      type: "website",
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: "PT BOHLAM DJAYA company profile",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteConfig.ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
    // Favicon diambil otomatis dari src/app/icon.png (Next.js App Router file convention).
  };
}
