import type { CaseStudy } from "@/types";

/**
 * Canonical case study assets/slugs.
 * Localized copy (title/summary/challenge/solution/result) lives in:
 * - src/data/dictionaries/id.ts
 * - src/data/dictionaries/en.ts
 *
 * Keep slugs and image paths aligned across dictionaries.
 */
export const caseStudyAssets: Array<Pick<CaseStudy, "slug" | "image" | "imageAlt">> = [
  {
    slug: "transformasi-tata-kelola",
    image: "/images/projects/project-1.svg",
    imageAlt: "Project visual placeholder 1",
  },
  {
    slug: "kemitraan-strategis-regional",
    image: "/images/projects/project-2.svg",
    imageAlt: "Project visual placeholder 2",
  },
  {
    slug: "peta-jalan-pertumbuhan",
    image: "/images/projects/project-3.svg",
    imageAlt: "Project visual placeholder 3",
  },
];

export type { CaseStudy };
