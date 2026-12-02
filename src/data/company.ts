/**
 * Company and authorship facts used by the About page, footer and JSON-LD.
 *
 * Every TODO_ value is a placeholder for a real fact that has not been
 * supplied yet. Do not replace them with guesses. The build prints a warning
 * listing any TODO_ left in the generated HTML (scripts/prerender.mjs).
 */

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
};

/** Byline for feature guides. */
export const guideAuthor = "TODO_AUTHOR";

/** Named clinician who reviews the health guides. Never fill with an invented person. */
export const clinicalReviewer = "TODO_CLINICAL_REVIEWER";

/** The reviewer's credentials as they want them shown, e.g. "MD, cardiologist". */
export const clinicalReviewerCredentials = "TODO_REVIEWER_CREDENTIALS";
