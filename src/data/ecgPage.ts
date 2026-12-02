/**
 * Content for /features/ecg/. FAQ entries are rendered on the page (no FAQPage
 * schema: it no longer earns a rich result for this kind of site).
 *
 * PulzFit-specific facts come from the rest of the site (features, FAQ, heart
 * section, pricing). Everything else is general, conservative information about
 * single-lead ECG. Review medical wording with a qualified person before launch.
 */

export const ecgUpdated = "2026-12-03";

/** Which plan includes ECG. Confirmed by the founder 2026-12-03. */
export const ECG_PLAN_ANSWER =
  "Yes, Essential users can take and save ECG readings. PulzFit Plus adds deep ECG and HRV analysis, the AI Health Coach and unlimited history.";

/** First publication date. Fill in from the deploy history; don't guess. */
export const ecgPublished = "TODO_DATE_PUBLISHED";

/** Primary sources. Placeholder until the medical reviewer supplies them; never invent citations. */
export const ecgSources = [
  "TODO_SOURCES: add 2–3 primary sources (a peer-reviewed single-lead ECG validation study; ESC or AHA patient guidance)",
];

/** Page H1, reused as the Article headline. */
export const ecgHeadline = "ECG on PulzFit: single-lead heart rhythm checks on your wrist";

export interface FaqEntry {
  question: string;
  answer: string;
}

export const ecgFaq: FaqEntry[] = [
  {
    question: "Is PulzFit's ECG medically certified?",
    answer:
      "No. PulzFit's single-lead ECG provides rhythm analysis and irregularity flags for wellness awareness. It is not a medical device and is not a substitute for professional diagnosis, so always consult a clinician for medical decisions.",
  },
  {
    question: "Can PulzFit detect a heart attack?",
    answer:
      "No. A single-lead ECG cannot detect a heart attack. If you have chest pain, pressure, shortness of breath or other warning signs, call your local emergency number straight away. Do not wait for a reading.",
  },
  {
    question: "How long does an ECG reading take?",
    answer:
      "A reading takes about 30 seconds. Sit still with your arm relaxed and supported, and follow the steps in the PulzFit app. Movement and loose contact can make a recording unreadable.",
  },
  {
    question: "Which plan do I need for ECG?",
    // Single source: the homepage pricing section and llms.txt read this answer
    answer: ECG_PLAN_ANSWER,
  },
  {
    question: "Does PulzFit's ECG work with iPhone and Android?",
    answer:
      "Yes. The PulzFit app works with iOS 15 and later and Android 9 and later, and syncs with the bracelet over Bluetooth 5.2.",
  },
];
