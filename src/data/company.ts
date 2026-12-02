/**
 * Company and authorship facts used by the About page, footer and JSON-LD.
 *
 * Every TODO_ value is a placeholder for a real fact that has not been
 * supplied yet. Do not replace them with guesses. Placeholders are never
 * published: components hide unfilled fields and JSON-LD drops them, and the
 * production build fails if one would reach an indexable page.
 */
import { isFilled } from "@/lib/placeholder";

export const company = {
  brand: "PulzFit",
  legalName: "TODO_LEGAL_ENTITY",
  /** Finnish Business ID (Y-tunnus), format 1234567-8 */
  businessId: "TODO_Y_TUNNUS",
  address: {
    street: "TODO_STREET_ADDRESS",
    postalCode: "TODO_POSTAL_CODE",
    city: "TODO_CITY",
    country: "FI",
  },
  founder: {
    name: "TODO_FOUNDER_NAME",
    role: "TODO_FOUNDER_ROLE",
    bio: "TODO_FOUNDER_BIO",
  },
  /** Live public profiles only. Remove any entry that doesn't exist yet. */
  sameAs: ["TODO_LINKEDIN", "TODO_INSTAGRAM", "TODO_YOUTUBE"],
  /** /about/ opening paragraph. */
  aboutIntro: "TODO_ABOUT_INTRO",
  /** /about/ "Our story" section. */
  story: "TODO_OUR_STORY",
};

/**
 * /about/ is indexed and linked from the header and footer only once every fact on it
 * is real. Until then it stays reachable by URL for preview, with noindex.
 */
export const aboutReady = [
  company.aboutIntro,
  company.story,
  company.founder.name,
  company.founder.role,
  company.founder.bio,
  company.legalName,
  company.businessId,
  company.address.street,
  company.address.postalCode,
  company.address.city,
].every(isFilled);

/** Byline for feature guides. */
export const guideAuthor = "TODO_AUTHOR";

/** Named clinician who reviews the health guides. Never fill with an invented person. */
export const clinicalReviewer = "TODO_CLINICAL_REVIEWER";

/** The reviewer's credentials as they want them shown, e.g. "MD, cardiologist". */
export const clinicalReviewerCredentials = "TODO_REVIEWER_CREDENTIALS";
