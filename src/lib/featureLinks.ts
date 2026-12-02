import type { HealthFeature } from "@/data/features";
import { guides } from "@/data/guides";

/** Slugs with a published guide page. ECG has its own page; the rest come from data/guides.ts. */
const builtGuides = new Set(["ecg", ...guides.map((g) => g.slug)]);

export const hasGuide = (f: HealthFeature) => builtGuides.has(f.slug);

/**
 * Where a feature card links: its guide at /features/<slug>/ when one exists,
 * otherwise the matching homepage section (never a URL that would 404).
 */
export const featureHref = (f: HealthFeature) =>
  hasGuide(f) ? `/features/${f.slug}/` : `/#${f.section}`;
