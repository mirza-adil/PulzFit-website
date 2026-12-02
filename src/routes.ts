import type { ComponentType } from "react";
import { Home } from "@/pages/Home";
import { FeaturesHub } from "@/pages/FeaturesHub";
import { FeatureEcg } from "@/pages/FeatureEcg";
import { NotFound } from "@/pages/NotFound";
import { FeatureGuide } from "@/pages/FeatureGuide";
import { About } from "@/pages/About";
import { ecgGuide, guides } from "@/data/guides";
import { pageJsonLd, siteDescription, siteJsonLd, siteSocialDescription, siteTitle } from "@/seo";
import { ecgHeadline, ecgPublished, ecgUpdated } from "@/data/ecgPage";
import { aboutReady, clinicalReviewer, guideAuthor } from "@/data/company";
import { normalizePath } from "@/lib/route";

export interface SiteRoute {
  /** URL path with leading and trailing slash. Prerendered to dist<path>index.html. */
  path: string;
  title: string;
  description: string;
  /**
   * og:description / twitter:description: a shorter, social-first line (≤ 110 chars),
   * different from the meta description. Required on indexable pages (the build checks).
   */
  socialDescription?: string;
  ogType: "website" | "article";
  /** Date the page's content last changed (YYYY-MM-DD). Used as sitemap <lastmod>. */
  updated: string;
  /** Keep out of search: adds a noindex robots meta and leaves the page out of the sitemap. */
  noindex?: boolean;
  /** Prerender to this file (relative to dist) instead of dist<path>index.html. */
  outFile?: string;
  /**
   * Files whose edits change this page's content (repo-relative). The build warns when
   * git shows one of them changed after `updated`, so sitemap dates don't go stale.
   */
  sources?: string[];
  /** Omit for pages that need no structured data. */
  jsonLd?: (siteUrl: string) => object;
  Component: ComponentType;
}

const featuresHub = {
  path: "/features/",
  title: "PulzFit Features: ECG, Sleep, HRV, SpO₂ & More",
  description:
    "Everything the PulzFit health bracelet tracks: ECG, heart rate, HRV, SpO₂, skin temperature, sleep, stress and family care, with in-depth guides.",
  socialDescription: "Every PulzFit feature in one place: ECG, heart rate, HRV, SpO₂, sleep, stress and family care.",
  updated: "2026-12-03",
};

interface GuideMeta {
  slug: string;
  title: string;
  socialDescription?: string;
  description: string;
  updated: string;
  /** Last breadcrumb item. */
  crumb: string;
  headline: string;
  datePublished: string;
  published: boolean;
  sources: string[];
  Component: ComponentType;
  /** What the guide is about, for the MedicalWebPage node. */
  medicalTopic: { "@type": string; name: string };
}

/** A feature guide at /features/<slug>/: Article + breadcrumb schema, noindex until published. */
function guideRoute(g: GuideMeta): SiteRoute {
  const meta = {
    path: `/features/${g.slug}/`,
    title: g.title,
    description: g.description,
    // Guides without their own social line use the H1, which is short and question-free
    socialDescription: g.socialDescription ?? g.headline,
    updated: g.updated,
  };
  return {
    ...meta,
    noindex: !g.published,
    ogType: "article",
    sources: g.sources,
    jsonLd: pageJsonLd({
      ...meta,
      pageType: "MedicalWebPage",
      medicalTopic: g.medicalTopic,
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Features", path: "/features/" }, { name: g.crumb }],
      article: {
        headline: g.headline,
        author: guideAuthor,
        reviewedBy: clinicalReviewer,
        datePublished: g.datePublished,
      },
    }),
    Component: g.Component,
  };
}

const about = {
  path: "/about/",
  title: "About PulzFit: The Team Behind the Health Bracelet",
  description:
    "The story behind PulzFit, the team building the screenless AI health bracelet, our company details in Finland and how to get in touch.",
  socialDescription: "Meet the team behind PulzFit, the screenless health bracelet, and find out how to reach us.",
  updated: "2026-12-03",
};

export const routes: SiteRoute[] = [
  {
    path: "/",
    title: siteTitle,
    description: siteDescription,
    socialDescription: siteSocialDescription,
    ogType: "website",
    updated: "2026-12-03",
    sources: ["src/pages/Home.tsx", "src/data/specs.ts", "src/data/pricing.ts", "src/data/faq.ts"],
    jsonLd: siteJsonLd,
    Component: Home,
  },
  {
    ...featuresHub,
    ogType: "website",
    sources: ["src/pages/FeaturesHub.tsx", "src/data/features.ts"],
    jsonLd: pageJsonLd({
      ...featuresHub,
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Features" }],
    }),
    Component: FeaturesHub,
  },
  guideRoute({
    ...ecgGuide,
    title: "PulzFit ECG: Single-Lead Heart Rhythm Checks",
    description:
      "How PulzFit's single-lead ECG works, how to take a 30-second reading, what it can and can't detect, and what to do if a reading is flagged as irregular.",
    socialDescription: "How PulzFit's 30-second single-lead ECG works, and what it can and can't tell you about your heart.",
    updated: ecgUpdated,
    crumb: "ECG",
    medicalTopic: { "@type": "MedicalTest", name: "Electrocardiography" },
    headline: ecgHeadline,
    datePublished: ecgPublished,
    sources: ["src/pages/FeatureEcg.tsx", "src/data/ecgPage.ts"],
    Component: FeatureEcg,
  }),
  {
    ...about,
    // Placeholder facts until company.ts is filled: preview by URL only
    noindex: !aboutReady,
    ogType: "website",
    sources: ["src/pages/About.tsx", "src/data/company.ts"],
    jsonLd: pageJsonLd({
      ...about,
      pageType: "AboutPage",
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "About" }],
    }),
    Component: About,
  },
  ...guides.map((g) => guideRoute({
      ...g,
      headline: g.h1,
      sources: ["src/data/guides.ts", "src/pages/FeatureGuide.tsx"],
      Component: FeatureGuide,
    })),
];

/** Branded 404. nginx serves dist/404.html with status 404 for unknown paths (error_page 404). */
export const notFoundRoute: SiteRoute = {
  path: "/404/",
  title: "Page not found | PulzFit",
  description: "This page doesn't exist. Find PulzFit's features or the ECG guide instead.",
  ogType: "website",
  updated: "2026-11-17",
  noindex: true,
  outFile: "404.html",
  Component: NotFound,
};

/** The route for a pathname; unknown paths get the 404 page (matches what nginx serves). */
export function findRoute(pathname: string): SiteRoute {
  const path = normalizePath(pathname);
  return routes.find((r) => r.path === path) ?? notFoundRoute;
}
