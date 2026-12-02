import type { HealthFeature } from "@/data/features";
import { allGuides } from "@/data/guides";

/** Slugs whose guide is published. Unpublished guides exist by URL but aren't linked. */
const builtGuides = new Set(allGuides.filter((g) => g.published).map((g) => g.slug));

export const hasGuide = (f: HealthFeature) => builtGuides.has(f.slug);

/**
 * Where a feature card links: its guide at /features/<slug>/ when it is published,
 * otherwise the matching homepage section (never a URL that would 404).
 */
export const featureHref = (f: HealthFeature) =>
  hasGuide(f) ? `/features/${f.slug}/` : `/#${f.section}`;
