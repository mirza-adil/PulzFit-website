import type { ComponentType } from "react";
import { Home } from "@/pages/Home";
import { FeaturesHub } from "@/pages/FeaturesHub";
import { FeatureEcg } from "@/pages/FeatureEcg";
import { NotFound } from "@/pages/NotFound";
import { FeatureGuide } from "@/pages/FeatureGuide";
import { About } from "@/pages/About";
import { ecgGuide, guides } from "@/data/guides";
import { pageJsonLd, siteDescription, siteJsonLd, siteTitle } from "@/seo";
import { ecgHeadline, ecgPublished, ecgUpdated } from "@/data/ecgPage";
import { clinicalReviewer, guideAuthor } from "@/data/company";
import { normalizePath } from "@/lib/route";

export interface SiteRoute {
  /** URL path with leading and trailing slash. Prerendered to dist<path>index.html. */
  path: string;
  title: string;
  description: string;
  ogType: "website" | "article";
  /** Date the page's content last changed (YYYY-MM-DD). Used as sitemap <lastmod>. */
  updated: string;
  /** Keep out of search: adds a noindex robots meta and leaves the page out of the sitemap. */
  noindex?: boolean;
  /** Prerender to this file (relative to dist) instead of dist<path>index.html. */
  outFile?: string;
  /** Omit for pages that need no structured data. */
  jsonLd?: (siteUrl: string) => object;
  Component: ComponentType;
}

const featuresHub = {
  path: "/features/",
  title: "PulzFit Features: ECG, Sleep, HRV, SpO₂ & More",
  description:
    "Everything the PulzFit health bracelet tracks: ECG, heart rate, HRV, SpO₂, skin temperature, sleep, stress and family care, with in-depth guides.",
  updated: "2026-12-02",
};

const ecg = {
  path: "/features/ecg/",
  title: "PulzFit ECG: Single-Lead Heart Rhythm Checks",
  description:
    "How PulzFit's single-lead ECG works, how to take a 30-second reading, what it can and can't detect, and what to do if a reading is flagged as irregular.",
  updated: ecgUpdated,
};

const about = {
  path: "/about/",
  title: "About PulzFit: The Team Behind the Health Bracelet",
  description:
    "The story behind PulzFit, the team building the screenless AI health bracelet, our company details in Finland and how to get in touch.",
  updated: "2026-12-02",
};

export const routes: SiteRoute[] = [
  {
    path: "/",
    title: siteTitle,
    description: siteDescription,
    ogType: "website",
    updated: "2026-12-02",
    jsonLd: siteJsonLd,
    Component: Home,
  },
  {
    ...featuresHub,
    ogType: "website",
    jsonLd: pageJsonLd({
      ...featuresHub,
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Features" }],
    }),
    Component: FeaturesHub,
  },
  {
    ...ecg,
    noindex: !ecgGuide.published,
    ogType: "article",
    jsonLd: pageJsonLd({
      ...ecg,
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "Features", path: "/features/" }, { name: "ECG" }],
      article: {
        headline: ecgHeadline,
        author: guideAuthor,
        reviewedBy: clinicalReviewer,
        datePublished: ecgPublished,
      },
    }),
    Component: FeatureEcg,
  },
  {
    ...about,
    ogType: "website",
    jsonLd: pageJsonLd({
      ...about,
      pageType: "AboutPage",
      breadcrumbs: [{ name: "Home", path: "/" }, { name: "About" }],
    }),
    Component: About,
  },
  ...guides.map((g): SiteRoute => {
    const meta = {
      path: `/features/${g.slug}/`,
      title: g.title,
      description: g.description,
      updated: g.updated,
    };
    return {
      ...meta,
      noindex: !g.published,
      ogType: "article",
      jsonLd: pageJsonLd({
        ...meta,
        breadcrumbs: [{ name: "Home", path: "/" }, { name: "Features", path: "/features/" }, { name: g.crumb }],
        article: {
          headline: g.h1,
          author: guideAuthor,
          reviewedBy: clinicalReviewer,
          datePublished: g.datePublished,
        },
      }),
      Component: FeatureGuide,
    };
  }),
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
