import { isFilled } from "@/lib/placeholder";

/**
 * Single source of truth for availability messaging. Every CTA label, the status
 * badge, the specs table, llms.txt and the Product schema offer are derived
 * from these two constants, so they can't drift apart.
 *
 * "preorder" and "available" need a checkout: scripts/prerender.mjs fails the
 * build if either is set while VITE_CHECKOUT_URL is empty.
 */

export type LaunchStatus = "waitlist" | "preorder" | "available";

export const LAUNCH_STATUS: LaunchStatus = "waitlist";

/** Human-readable ship date, e.g. "March 2027". */
export const SHIP_DATE = "TODO_SHIP_DATE";

/**
 * Free shipping / 30-day returns / 2-year warranty are purchase terms. Set this to the
 * date legal confirmed them (YYYY-MM-DD); until then the badges stay hidden.
 */
export const PURCHASE_TERMS_CONFIRMED = "TODO_CONFIRM_SHIPPING_RETURNS";

/** Ship date wording, or nothing while SHIP_DATE is a placeholder. */
const hasShipDate = isFilled(SHIP_DATE);

interface LaunchCopy {
  /** Main CTA (hero, guide pages). */
  cta: string;
  /** Compact CTA for tight spaces (navbar, sticky bar). */
  ctaShort: string;
  /** Status badge text, e.g. next to the price. */
  badge: string;
  /** Submit button of the sign-up form. */
  formSubmit: string;
  /** Plan card CTA for a paid plan. */
  planCta: (planName: string) => string;
  /** Closing sentence of the meta description. */
  metaCta: string;
  /** Product offer availability; null omits `offers` from the Product schema. */
  schemaAvailability: string | null;
  /**
   * Show shipping/returns/warranty badges. Off while nothing can be bought: they are
   * purchase terms, and they must be confirmed before they are shown (see src/seo.ts).
   */
  showPurchaseTerms: boolean;
}

const copy: Record<LaunchStatus, LaunchCopy> = {
  waitlist: {
    cta: "Join the waitlist",
    ctaShort: "Join the waitlist",
    badge: hasShipDate ? `Coming ${SHIP_DATE}` : "Coming soon",
    formSubmit: "Join the waitlist",
    planCta: () => "Join the waitlist",
    metaCta: "Join the PulzFit waitlist.",
    // Nothing can be bought yet, so the Product carries no offer
    schemaAvailability: null,
    showPurchaseTerms: false,
  },
  preorder: {
    cta: hasShipDate ? `Pre-order — ships ${SHIP_DATE}` : "Pre-order",
    ctaShort: "Pre-order",
    badge: hasShipDate ? `Pre-order · ships ${SHIP_DATE}` : "Pre-order",
    formSubmit: "Join the pre-order list",
    planCta: (name) => `Pre-order with ${name}`,
    metaCta: "Pre-order PulzFit.",
    schemaAvailability: "https://schema.org/PreOrder",
    showPurchaseTerms: true,
  },
  available: {
    cta: "Buy PulzFit",
    ctaShort: "Buy now",
    badge: "In stock",
    formSubmit: "Get in touch",
    planCta: (name) => `Choose ${name}`,
    metaCta: "Order PulzFit today.",
    schemaAvailability: "https://schema.org/InStock",
    showPurchaseTerms: true,
  },
};

const status = copy[LAUNCH_STATUS];

export const launch: LaunchCopy = {
  ...status,
  // Purchase terms need both a status that sells and legally confirmed terms
  showPurchaseTerms: status.showPurchaseTerms && isFilled(PURCHASE_TERMS_CONFIRMED),
};

/** The one availability label (badge, specs row, llms.txt). Derived from LAUNCH_STATUS. */
export const AVAILABILITY_LABEL = launch.badge;

/** Statuses that sell something and therefore need VITE_CHECKOUT_URL. */
export const needsCheckout = (["preorder", "available"] as LaunchStatus[]).includes(LAUNCH_STATUS);
export const schemaAvailability = launch.schemaAvailability;
