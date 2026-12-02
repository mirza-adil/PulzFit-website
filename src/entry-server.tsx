import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { AppProviders } from "./providers/AppProviders";

import { routes, notFoundRoute } from "./routes";

/** Every page to prerender, including the 404 (kept out of the sitemap via noindex). */
export const prerenderRoutes = [...routes, notFoundRoute];
export { routes };
export { productPrice, pricingPlans } from "./data/pricing";
export { ECG_PLAN_ANSWER } from "./data/ecgPage";
export { launch, LAUNCH_STATUS, needsCheckout, AVAILABILITY_LABEL } from "./lib/launch";
export { CHECKOUT_URL, CONTACT_ENDPOINT, PUBLIC_EMAIL } from "./lib/config";

/** Build-time render of one route, used by scripts/prerender.mjs. */
export function render(path: string): string {
  return renderToString(
    <StrictMode>
      <AppProviders>
        <App path={path} />
      </AppProviders>
    </StrictMode>
  );
}
