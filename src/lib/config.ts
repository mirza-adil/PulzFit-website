/**
 * Runtime site configuration, read from Vite env vars (see .env.example).
 */
const env = import.meta.env;

export const CONTACT_EMAIL = "TODO_BRAND_EMAIL@pulzfit.com";

/** POST endpoint for the contact form. When unset, the form falls back to mailto. */
export const CONTACT_ENDPOINT = env.VITE_CONTACT_ENDPOINT?.trim() || "";

/**
 * Privacy policy path, linked from the waitlist consent checkbox.
 * Leave empty until the /privacy/ page ships (DEV-08), then set to "/privacy/".
 */
export const PRIVACY_PATH = "";

/** External checkout URL. When unset, plan CTAs scroll to #contact. */
export const CHECKOUT_URL = env.VITE_CHECKOUT_URL?.trim() || "";

/** Checkout link for a specific subscription plan, or the contact section as a fallback. */
export function planHref(planId: string): string {
  if (!CHECKOUT_URL) return "#contact";
  const url = new URL(CHECKOUT_URL);
  url.searchParams.set("plan", planId);
  return url.toString();
}

/** Props for links that may point off-site. */
export function linkProps(href: string) {
  return href.startsWith("http")
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : { href };
}
