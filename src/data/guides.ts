/**
 * Feature guides rendered by src/pages/FeatureGuide.tsx, one route each
 * (see src/routes.ts). The ECG guide has its own page (FeatureEcg.tsx).
 *
 * Structure only: every TODO_CONTENT is body copy still to be written and
 * reviewed. Keep titles ≤ 60 characters and descriptions ≤ 155.
 *
 * `published: false` keeps a guide reachable by URL for previewing, but adds
 * noindex, leaves it out of sitemap.xml and llms.txt, and feature cards link
 * to the homepage section instead. Flip to true once the copy is final.
 */

export const TODO_CONTENT = "TODO_CONTENT";

export interface GuideSection {
  id: string;
  /** Question-style H2. */
  title: string;
  paragraphs: string[];
}

export interface GuideEntry {
  slug: string;
  /** Feature id in src/data/features.ts. */
  featureId: string;
  published: boolean;
}

export interface Guide extends GuideEntry {
  /** Last breadcrumb item. */
  crumb: string;
  /** What the guide is about, for the MedicalWebPage JSON-LD. */
  medicalTopic: { "@type": string; name: string };
  /** <title> */
  title: string;
  /** Meta description */
  description: string;
  /** H1, also the Article headline. */
  h1: string;
  updated: string;
  /** First publication date. Fill in on first deploy. */
  datePublished: string;
  intro: string;
  /** Sections before the can/can't block. */
  sections: GuideSection[];
  canCannotTitle: string;
  can: string[];
  cannot: string[];
  /** Sections after the can/can't block. */
  moreSections: GuideSection[];
}

const todo = (n = 2) => Array.from({ length: n }, () => TODO_CONTENT);

const scaffoldDate = "2026-12-02";

/** /features/ecg/ has its own page (FeatureEcg.tsx); listed here for its publishing state. */
export const ecgGuide: GuideEntry = { slug: "ecg", featureId: "ecg", published: true };

export const guides: Guide[] = [
  {
    slug: "hrv",
    medicalTopic: { "@type": "MedicalTest", name: "Heart rate variability" },
    published: false,
    featureId: "hrv",
    crumb: "HRV",
    title: "PulzFit HRV: Heart-Rate Variability Tracking Explained",
    description:
      "How PulzFit measures heart-rate variability (HRV), what your HRV trend can and can't tell you about recovery and stress, and how to read it in the app.",
    h1: "HRV on PulzFit: heart-rate variability and recovery",
    updated: scaffoldDate,
    datePublished: "TODO_DATE_PUBLISHED",
    intro: TODO_CONTENT,
    sections: [
      { id: "what-is", title: "What is heart-rate variability (HRV)?", paragraphs: todo() },
      { id: "how-measured", title: "How does PulzFit measure HRV?", paragraphs: todo() },
      { id: "reading-trend", title: "How do I read my HRV trend in the app?", paragraphs: todo() },
    ],
    canCannotTitle: "What PulzFit's HRV tracking can and can't tell you",
    can: todo(3),
    cannot: todo(3),
    moreSections: [
      { id: "affects", title: "What can affect your HRV readings?", paragraphs: todo() },
      { id: "context", title: "How does HRV fit with heart rate, sleep and stress?", paragraphs: todo(1) },
    ],
  },
  {
    slug: "sleep-tracking",
    medicalTopic: { "@type": "Thing", name: "Sleep" },
    published: false,
    featureId: "sleep",
    crumb: "Sleep tracking",
    title: "PulzFit Sleep Tracking: Stages and Nightly Sleep Score",
    description:
      "How PulzFit tracks light, deep and REM sleep from heart rate, HRV, movement and temperature, how the nightly Sleep Score works, and its limits.",
    h1: "Sleep tracking on PulzFit: sleep stages and your nightly Sleep Score",
    updated: scaffoldDate,
    datePublished: "TODO_DATE_PUBLISHED",
    intro: TODO_CONTENT,
    sections: [
      { id: "how-tracked", title: "How does PulzFit track your sleep?", paragraphs: todo() },
      { id: "stages", title: "What are light, deep and REM sleep?", paragraphs: todo() },
      { id: "sleep-score", title: "How is the nightly Sleep Score calculated?", paragraphs: todo() },
    ],
    canCannotTitle: "What PulzFit's sleep tracking can and can't tell you",
    can: todo(3),
    cannot: todo(3),
    moreSections: [
      { id: "accuracy", title: "How can I get more reliable sleep data?", paragraphs: todo() },
      { id: "see-doctor", title: "When should I talk to a doctor about my sleep?", paragraphs: todo(1) },
    ],
  },
  {
    slug: "spo2",
    medicalTopic: { "@type": "MedicalTest", name: "Pulse oximetry" },
    published: false,
    featureId: "spo2",
    crumb: "SpO₂",
    title: "PulzFit SpO₂: Overnight Blood Oxygen Tracking",
    description:
      "How PulzFit measures blood oxygen (SpO₂) overnight, what your readings mean for breathing and recovery, what they can't tell you, and when to see a doctor.",
    h1: "Blood oxygen (SpO₂) on PulzFit: overnight tracking explained",
    updated: scaffoldDate,
    datePublished: "TODO_DATE_PUBLISHED",
    intro: TODO_CONTENT,
    sections: [
      { id: "what-is", title: "What is blood oxygen saturation (SpO₂)?", paragraphs: todo() },
      { id: "how-measured", title: "How does PulzFit measure SpO₂?", paragraphs: todo() },
      { id: "overnight", title: "Why does PulzFit track SpO₂ overnight?", paragraphs: todo() },
    ],
    canCannotTitle: "What PulzFit's SpO₂ readings can and can't tell you",
    can: todo(3),
    cannot: todo(3),
    moreSections: [
      { id: "affects", title: "What can affect SpO₂ readings?", paragraphs: todo() },
      { id: "see-doctor", title: "When should I see a doctor about low readings?", paragraphs: todo(1) },
    ],
  },
  {
    slug: "family-health-monitoring",
    medicalTopic: { "@type": "Thing", name: "Remote health monitoring" },
    published: false,
    featureId: "family",
    crumb: "Family health monitoring",
    title: "PulzFit Family Health Monitoring: Share and Get Alerts",
    description:
      "How PulzFit's Family plan links the people you care about, what linked members can see, which alerts are shared, and how privacy and consent work.",
    h1: "Family health monitoring on PulzFit: stay close to the people you care about",
    updated: scaffoldDate,
    datePublished: "TODO_DATE_PUBLISHED",
    intro: TODO_CONTENT,
    sections: [
      { id: "what-is", title: "What is family health monitoring on PulzFit?", paragraphs: todo() },
      { id: "linking", title: "How do I link family members?", paragraphs: todo() },
      { id: "what-shared", title: "What can linked family members see?", paragraphs: todo() },
      { id: "alerts", title: "Which alerts are shared with family?", paragraphs: todo() },
    ],
    canCannotTitle: "What family health monitoring can and can't do",
    can: todo(3),
    cannot: todo(3),
    moreSections: [
      { id: "privacy", title: "How does PulzFit protect shared health data?", paragraphs: todo() },
      { id: "plan", title: "Which plan do I need for family monitoring?", paragraphs: todo(1) },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);

/** Every guide, including ECG, with its publishing state. */
export const allGuides: GuideEntry[] = [ecgGuide, ...guides];
