import { productPrice } from "@/data/pricing";
import { CONTACT_EMAIL } from "@/lib/config";
import { isPlaceholder } from "@/lib/placeholder";
import { specs } from "@/data/specs";
import { company } from "@/data/company";
import { launch, schemaAvailability } from "@/lib/launch";

/**
 * JSON-LD builders. Each route in src/routes.ts picks one; scripts/prerender.mjs
 * serialises the result into a <script type="application/ld+json"> in the static
 * HTML, so structured data never depends on client-side JS.
 *
 * Deliberately not emitted: FAQPage (no Google rich result for this site type)
 * and aggregateRating (no real reviews exist yet).
 */

/** Keep in sync with <title> / meta description in index.html. */
export const siteTitle = "PulzFit — Screenless AI Health Bracelet with ECG & HRV";

/** The product summary on its own, reused as the Product schema description. */
export const productSummary =
  "Track ECG, HRV, sleep and SpO₂ on one screenless band with a 12–15 day battery and 100 m water resistance, plus family care.";

export const siteDescription = `${productSummary} ${launch.metaCta}`;

/** Shorter, social-first line for og:description / twitter:description (≤ 110 chars). */
export const siteSocialDescription = `Screenless health bracelet for ECG, HRV, sleep and SpO₂, with a 12–15 day battery. ${launch.metaCta}`;

/** Main product image shown in the hero (ProductShowcase). */
export const heroImage = "/pulzfit-product-clean.webp";

type Node = Record<string, unknown>;

const orgId = (siteUrl: string) => `${siteUrl}/#org`;
const websiteId = (siteUrl: string) => `${siteUrl}/#website`;
const productId = (siteUrl: string) => `${siteUrl}/#product`;

const person = (name: string) => ({ "@type": "Person", name });

/**
 * Placeholder values (TODO_...) must never reach structured data as if they were facts.
 * Applied once to every graph: drops placeholder strings, then any array, object or
 * Person/ContactPoint left without its required value, so a missing fact means a
 * missing property rather than a wrong one.
 */

/** Placeholders left out of JSON-LD, reported by scripts/prerender.mjs so they aren't forgotten. */
export const omittedPlaceholders = new Set<string>();

function withoutPlaceholders<T>(value: T): T | undefined {
  if (isPlaceholder(value)) {
    for (const [token] of (value as string).matchAll(/TODO_[A-Z0-9_]+/g)) omittedPlaceholders.add(token);
    return undefined;
  }
  if (Array.isArray(value)) {
    const items = value.map(withoutPlaceholders).filter((v) => v !== undefined);
    return (items.length ? items : undefined) as T | undefined;
  }
  if (value && typeof value === "object") {
    const entries = Object.entries(value)
      .map(([k, v]) => [k, withoutPlaceholders(v)] as const)
      .filter(([, v]) => v !== undefined);
    const node = Object.fromEntries(entries) as Record<string, unknown>;
    // A typed node with nothing but its @type (e.g. a Person whose name was a placeholder) says nothing
    if ("@type" in node && Object.keys(node).length === 1) return undefined;
    // A contact point without any way to contact is not one
    if (node["@type"] === "ContactPoint" && !node.email && !node.telephone && !node.url) return undefined;
    return node as T;
  }
  return value;
}

const graphOf = (nodes: Node[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes.map((n) => withoutPlaceholders(n)).filter(Boolean),
});

/** Sitewide Organization node. Included in every page's graph. */
export function organizationNode(siteUrl: string): Node {
  return {
    "@type": "Organization",
    "@id": orgId(siteUrl),
    name: company.brand,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/logo-512.png`,
    email: CONTACT_EMAIL,
    founder: person(company.founder.name),
    sameAs: company.sameAs,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: CONTACT_EMAIL,
      availableLanguage: ["en"],
    },
  };
}

/** Sitewide WebSite node, published by the Organization. Included in every page's graph. */
export function websiteNode(siteUrl: string): Node {
  return {
    "@type": "WebSite",
    "@id": websiteId(siteUrl),
    name: company.brand,
    url: `${siteUrl}/`,
    publisher: { "@id": orgId(siteUrl) },
    inLanguage: "en",
  };
}

/** Product name in structured data. */
export const productName = "PulzFit screenless health bracelet";

/**
 * The one Product entity. Every page that mentions the product uses this exact node
 * (same @id, name, brand, image, description), so search engines see a single product.
 * The homepage adds the details (specs, offer) on top.
 */
export function productCore(siteUrl: string): Node {
  return {
    "@type": "Product",
    "@id": productId(siteUrl),
    name: productName,
    description: productSummary,
    image: [`${siteUrl}${heroImage}`, `${siteUrl}/og-image.png`],
    brand: { "@id": orgId(siteUrl) },
  };
}

/** Homepage: Organization, WebSite, WebPage and Product. */
export function siteJsonLd(siteUrl: string) {
  return graphOf([
    organizationNode(siteUrl),
    websiteNode(siteUrl),
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: `${siteUrl}/`,
      name: siteTitle,
      description: siteDescription,
      inLanguage: "en",
      isPartOf: { "@id": websiteId(siteUrl) },
      about: { "@id": productId(siteUrl) },
      primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}/og-image.png`, width: 1200, height: 630 },
    },
    {
      ...productCore(siteUrl),
      category: "Wearable health tracker",
      additionalProperty: specs
        .filter((s) => s.schema)
        .map((s) => ({ "@type": "PropertyValue", name: s.label, value: s.value })),
      manufacturer: { "@id": orgId(siteUrl) },
      ...(schemaAvailability
        ? {
            offers: {
              "@type": "Offer",
              price: productPrice.toFixed(2),
              priceCurrency: "EUR",
              availability: schemaAvailability,
              url: `${siteUrl}/#pricing`,
              seller: { "@id": orgId(siteUrl) },
              // Free shipping, 30-day returns and a 2-year warranty show in ContactCTA only once
              // PURCHASE_TERMS_CONFIRMED (src/lib/launch.ts) is set. Add shippingDetails and
              // hasMerchantReturnPolicy here only once those terms are confirmed and published.
            },
          }
        : {}),
    },
  ]);
}

interface PageJsonLdInput {
  path: string;
  title: string;
  description: string;
  updated: string;
  breadcrumbs: { name: string; path?: string }[];
  /** schema.org WebPage subtype. Health guides use MedicalWebPage. */
  pageType?: "WebPage" | "AboutPage" | "MedicalWebPage";
  /** What a MedicalWebPage is about, e.g. { "@type": "MedicalTest", name: "Electrocardiography" }. */
  medicalTopic?: Node;
  /** Emit an Article for guide pages. */
  article?: {
    headline: string;
    author: string;
    reviewedBy: string;
    datePublished: string;
  };
}

/** Inner pages embed the shared Product core rather than a bare cross-page @id reference. */
const productRef = productCore;

/** Inner pages: Organization + WebSite + WebPage + BreadcrumbList (+ Article for guides). */
export function pageJsonLd(input: PageJsonLdInput) {
  return (siteUrl: string) => {
    const url = `${siteUrl}${input.path}`;
    const webPage: Node = {
      "@type": input.pageType ?? "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: input.title,
      description: input.description,
      inLanguage: "en",
      dateModified: input.updated,
      isPartOf: { "@id": websiteId(siteUrl) },
      publisher: { "@id": orgId(siteUrl) },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    };
    if (input.pageType === "AboutPage") {
      webPage.about = { "@id": orgId(siteUrl) };
      webPage.mainEntity = { "@id": orgId(siteUrl) };
    } else if (input.medicalTopic) {
      webPage.about = input.medicalTopic;
      webPage.mentions = productRef(siteUrl);
    } else {
      webPage.about = productRef(siteUrl);
    }
    if (input.article) {
      // reviewedBy belongs to WebPage in schema.org, not Article
      webPage.reviewedBy = person(input.article.reviewedBy);
      webPage.datePublished = input.article.datePublished;
      webPage.author = person(input.article.author);
    }

    const graph: Node[] = [
      organizationNode(siteUrl),
      websiteNode(siteUrl),
      webPage,
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: input.breadcrumbs.map((b, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: b.name,
          ...(b.path ? { item: `${siteUrl}${b.path}` } : {}),
        })),
      },
    ];

    if (input.article) {
      graph.push({
        "@type": "Article",
        "@id": `${url}#article`,
        headline: input.article.headline,
        description: input.description,
        author: person(input.article.author),
        publisher: { "@id": orgId(siteUrl) },
        datePublished: input.article.datePublished,
        dateModified: input.updated,
        inLanguage: "en",
        image: `${siteUrl}/og-image.png`,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        about: productRef(siteUrl),
      });
    }

    return graphOf(graph);
  };
}
