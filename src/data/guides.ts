/**
 * Feature guides rendered by src/pages/FeatureGuide.tsx, one route each
 * (see src/routes.ts). The ECG guide has its own page (FeatureEcg.tsx) built
 * from the same parts (src/components/guide/GuideParts.tsx).
 *
 * Every guide follows one template: definition-first intro, "What is X?",
 * "How it works", "What it can and can't tell you", "When to talk to a doctor",
 * FAQ, byline, Sources, related guides and CTA.
 *
 * Structure only: every TODO_CONTENT is body copy still to be written and
 * medically reviewed. Never invent facts, figures or citations. Keep titles
 * ≤ 60 characters and descriptions ≤ 155 (the build checks indexable pages).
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
  /** Short name used for breadcrumbs and "related guides" links. */
  crumb: string;
  published: boolean;
}

export interface Guide extends GuideEntry {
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
  /** Definition-first opening paragraph: "X is…". */
  intro: string;
  whatIs: GuideSection;
  howItWorks: GuideSection;
  canCannotTitle: string;
  can: string[];
  cannot: string[];
  whenToSeeDoctor: GuideSection;
  faq: { question: string; answer: string }[];
  /** Primary sources, supplied by the medical reviewer. */
  sources: string[];
}

const todo = (n = 2) => Array.from({ length: n }, () => TODO_CONTENT);

const scaffoldDate = "2026-12-03";

const SOURCES_TODO =
  "TODO_SOURCES: add 2–3 primary sources (peer-reviewed validation research for this measurement; ESC, AHA or national health-service patient guidance)";

interface GuideSpec {
  slug: string;
  featureId: string;
  crumb: string;
  medicalTopic: Guide["medicalTopic"];
  title: string;
  description: string;
  h1: string;
  /** Headings for the template's fixed sections. */
  whatIsTitle: string;
  howItWorksTitle: string;
  canCannotTitle: string;
  doctorTitle: string;
}

/** A guide with the standard template and placeholder body copy. */
function guideScaffold(spec: GuideSpec): Guide {
  const { whatIsTitle, howItWorksTitle, doctorTitle, ...meta } = spec;
  return {
    ...meta,
    published: false,
    updated: scaffoldDate,
    datePublished: "TODO_DATE_PUBLISHED",
    intro: TODO_CONTENT,
    whatIs: { id: "what-is", title: whatIsTitle, paragraphs: todo() },
    howItWorks: { id: "how-it-works", title: howItWorksTitle, paragraphs: todo() },
    can: todo(3),
    cannot: todo(3),
    whenToSeeDoctor: { id: "see-a-doctor", title: doctorTitle, paragraphs: todo(1) },
    faq: [
      { question: "TODO_FAQ_QUESTION", answer: TODO_CONTENT },
      { question: "TODO_FAQ_QUESTION", answer: TODO_CONTENT },
    ],
    sources: [SOURCES_TODO],
  };
}

/** /features/ecg/ has its own page (FeatureEcg.tsx); listed here for its publishing state. */
export const ecgGuide: GuideEntry = { slug: "ecg", featureId: "ecg", crumb: "ECG", published: true };

export const guides: Guide[] = [
  guideScaffold({
    slug: "heart-rate",
    featureId: "hr",
    crumb: "Heart rate",
    medicalTopic: { "@type": "MedicalTest", name: "Heart rate" },
    title: "PulzFit Heart Rate: 24/7 Heart Rate Monitoring",
    description:
      "How PulzFit measures your heart rate day and night, what your heart-rate trends can and can't tell you, and when to talk to a doctor.",
    h1: "Heart rate on PulzFit: round-the-clock monitoring",
    whatIsTitle: "What is heart rate?",
    howItWorksTitle: "How does PulzFit measure heart rate?",
    canCannotTitle: "What PulzFit's heart-rate tracking can and can't tell you",
    doctorTitle: "When to talk to a doctor about your heart rate",
  }),
  guideScaffold({
    slug: "hrv",
    featureId: "hrv",
    crumb: "HRV",
    medicalTopic: { "@type": "MedicalTest", name: "Heart rate variability" },
    title: "PulzFit HRV: Heart-Rate Variability Tracking Explained",
    description:
      "How PulzFit measures heart-rate variability (HRV), what your HRV trend can and can't tell you about recovery and stress, and how to read it in the app.",
    h1: "HRV on PulzFit: heart-rate variability and recovery",
    whatIsTitle: "What is heart-rate variability (HRV)?",
    howItWorksTitle: "How does PulzFit measure HRV?",
    canCannotTitle: "What PulzFit's HRV tracking can and can't tell you",
    doctorTitle: "When to talk to a doctor about your HRV",
  }),
  guideScaffold({
    slug: "blood-pressure",
    featureId: "bp",
    crumb: "Blood pressure",
    medicalTopic: { "@type": "MedicalTest", name: "Blood pressure measurement" },
    title: "PulzFit Blood Pressure: Cuffless Estimates Explained",
    description:
      "How PulzFit's cuffless blood-pressure estimates work, why they are for spotting trends rather than replacing a cuff, and when to see a doctor.",
    h1: "Blood pressure on PulzFit: cuffless estimates and their limits",
    whatIsTitle: "What is a cuffless blood-pressure estimate?",
    howItWorksTitle: "How does PulzFit estimate blood pressure?",
    canCannotTitle: "What PulzFit's blood-pressure estimates can and can't tell you",
    doctorTitle: "When to talk to a doctor about your blood pressure",
  }),
  guideScaffold({
    slug: "spo2",
    featureId: "spo2",
    crumb: "SpO₂",
    medicalTopic: { "@type": "MedicalTest", name: "Pulse oximetry" },
    title: "PulzFit SpO₂: Overnight Blood Oxygen Tracking",
    description:
      "How PulzFit measures blood oxygen (SpO₂) overnight, what your readings mean for breathing and recovery, what they can't tell you, and when to see a doctor.",
    h1: "Blood oxygen (SpO₂) on PulzFit: overnight tracking explained",
    whatIsTitle: "What is blood oxygen saturation (SpO₂)?",
    howItWorksTitle: "How does PulzFit measure SpO₂?",
    canCannotTitle: "What PulzFit's SpO₂ readings can and can't tell you",
    doctorTitle: "When to talk to a doctor about low readings",
  }),
  guideScaffold({
    slug: "body-temperature",
    featureId: "temp",
    crumb: "Body temperature",
    medicalTopic: { "@type": "Thing", name: "Skin temperature" },
    title: "PulzFit Body Temperature: Skin Temperature Trends",
    description:
      "How PulzFit senses your skin temperature continuously, what temperature shifts can and can't tell you, and when to talk to a doctor.",
    h1: "Body temperature on PulzFit: continuous skin-temperature sensing",
    whatIsTitle: "What is skin temperature tracking?",
    howItWorksTitle: "How does PulzFit measure skin temperature?",
    canCannotTitle: "What PulzFit's temperature tracking can and can't tell you",
    doctorTitle: "When to talk to a doctor about your temperature",
  }),
  guideScaffold({
    slug: "sleep-tracking",
    featureId: "sleep",
    crumb: "Sleep tracking",
    medicalTopic: { "@type": "Thing", name: "Sleep" },
    title: "PulzFit Sleep Tracking: Stages and Nightly Sleep Score",
    description:
      "How PulzFit tracks light, deep and REM sleep from heart rate, HRV, movement and temperature, how the nightly Sleep Score works, and its limits.",
    h1: "Sleep tracking on PulzFit: sleep stages and your nightly Sleep Score",
    whatIsTitle: "What is sleep-stage tracking?",
    howItWorksTitle: "How does PulzFit track your sleep?",
    canCannotTitle: "What PulzFit's sleep tracking can and can't tell you",
    doctorTitle: "When to talk to a doctor about your sleep",
  }),
  guideScaffold({
    slug: "stress",
    featureId: "stress",
    crumb: "Stress",
    medicalTopic: { "@type": "Thing", name: "Stress" },
    title: "PulzFit Stress Monitoring: Your Daily Stress Index",
    description:
      "How PulzFit's stress index is calculated from HRV and skin response, what it can and can't tell you, and when to talk to a doctor.",
    h1: "Stress monitoring on PulzFit: your real-time stress index",
    whatIsTitle: "What is a stress index?",
    howItWorksTitle: "How does PulzFit measure stress?",
    canCannotTitle: "What PulzFit's stress index can and can't tell you",
    doctorTitle: "When to talk to a doctor about stress",
  }),
  guideScaffold({
    slug: "womens-health",
    featureId: "womens",
    crumb: "Women's health",
    medicalTopic: { "@type": "Thing", name: "Menstrual cycle" },
    title: "PulzFit Women's Health: Cycle Tracking Explained",
    description:
      "How PulzFit uses skin temperature for menstrual and fertility insights and cycle predictions, what they can and can't tell you, and when to see a doctor.",
    h1: "Women's health on PulzFit: temperature-based cycle tracking",
    whatIsTitle: "What is temperature-based cycle tracking?",
    howItWorksTitle: "How does PulzFit track your cycle?",
    canCannotTitle: "What PulzFit's cycle tracking can and can't tell you",
    doctorTitle: "When to talk to a doctor about your cycle",
  }),
  guideScaffold({
    slug: "medication-reminders",
    featureId: "meds",
    crumb: "Medication reminders",
    medicalTopic: { "@type": "Thing", name: "Medication reminders" },
    title: "PulzFit Medication Reminders: How They Work",
    description:
      "How PulzFit's medication reminders work across your devices, what they can and can't do, and when to talk to your doctor or pharmacist.",
    h1: "Medication reminders on PulzFit: never miss a dose",
    whatIsTitle: "What are PulzFit's medication reminders?",
    howItWorksTitle: "How do medication reminders work?",
    canCannotTitle: "What medication reminders can and can't do",
    doctorTitle: "When to talk to your doctor or pharmacist",
  }),
  guideScaffold({
    slug: "smart-alerts",
    featureId: "alerts",
    crumb: "Smart health alerts",
    medicalTopic: { "@type": "Thing", name: "Health alerts" },
    title: "PulzFit Smart Health Alerts: What Triggers Them",
    description:
      "How PulzFit's smart health alerts watch your baselines and flag unusual readings, what they can and can't detect, and when to talk to a doctor.",
    h1: "Smart health alerts on PulzFit: when a reading looks unusual",
    whatIsTitle: "What are smart health alerts?",
    howItWorksTitle: "How do PulzFit's alerts work?",
    canCannotTitle: "What smart health alerts can and can't do",
    doctorTitle: "When to talk to a doctor after an alert",
  }),
  guideScaffold({
    slug: "family-health-monitoring",
    featureId: "family",
    crumb: "Family health monitoring",
    medicalTopic: { "@type": "Thing", name: "Remote health monitoring" },
    title: "PulzFit Family Health Monitoring: Share and Get Alerts",
    description:
      "How PulzFit's Family plan links the people you care about, what linked members can see, which alerts are shared, and how privacy and consent work.",
    h1: "Family health monitoring on PulzFit: stay close to the people you care about",
    whatIsTitle: "What is family health monitoring?",
    howItWorksTitle: "How does family health monitoring work?",
    canCannotTitle: "What family health monitoring can and can't do",
    doctorTitle: "When to call a doctor or emergency services",
  }),
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);

/** Every guide, including ECG, with its publishing state. */
export const allGuides: GuideEntry[] = [ecgGuide, ...guides];
