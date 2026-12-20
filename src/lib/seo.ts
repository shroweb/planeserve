export const SITE_URL = "https://www.aircraftprogram.com";
export const SITE_NAME = "Aircraft Program";
export const OG_IMAGE = `${SITE_URL}/og-default.jpg`;
export const OG_IMAGE_ALT =
  "Business aircraft in a maintenance hangar, supported by Aircraft Program";

interface PageHeadOptions {
  title: string;
  description: string;
  /** Path beginning with "/" (or "" for the home page). Used for canonical and og:url. */
  path: string;
  type?: "website" | "article";
  noindex?: boolean;
  /** ISO date, article pages only. */
  published?: string;
  modified?: string;
  image?: string;
}

/** Keep meta descriptions within the ~160 character snippet limit. */
function fitDescription(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "")}…`;
}

export function pageHead({
  title,
  description,
  path,
  type = "website",
  noindex = false,
  published,
  modified,
  image = OG_IMAGE,
}: PageHeadOptions) {
  const url = `${SITE_URL}${path}`;
  description = fitDescription(description);
  const meta: Record<string, string>[] = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: type },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:image", content: image },
    { property: "og:image:alt", content: OG_IMAGE_ALT },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
  if (noindex) meta.push({ name: "robots", content: "noindex,follow" });
  if (published) meta.push({ property: "article:published_time", content: published });
  if (modified) meta.push({ property: "article:modified_time", content: modified });
  return {
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}

export function jsonLd(data: Record<string, unknown> | Record<string, unknown>[]) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  alternateName: ["Aircraft Program AOG Desk", "aircraftprogram.com"],
  description:
    "Retained AOG support for business jets and turboprops: a 24/7 AOG desk, AOG parts procurement and a digital Parts Passport.",
  slogan: "AOG cover in place before you are grounded",
  areaServed: "Worldwide",
  knowsAbout: [
    "Aircraft on ground (AOG) support",
    "AOG parts procurement",
    "Business jet parts sourcing",
    "Turboprop parts sourcing",
    "Helicopter parts sourcing",
    "Rotable and expendable aircraft parts",
    "EASA Form 1 and FAA 8130-3 release certificates",
    "Aircraft parts traceability",
    "Dangerous goods shipping for aircraft parts",
    "Customs clearance for AOG parts",
    "Legacy and out-of-production aircraft support",
  ],
  parentOrganization: {
    "@type": "Organization",
    name: "Moon Jet Group",
    url: "https://moonjetgroup.com",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AOG services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "24/7 AOG desk",
          url: `${SITE_URL}/aog`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AOG parts procurement",
          url: `${SITE_URL}/parts-sourcing`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Retained AOG cover for enrolled aircraft",
          url: `${SITE_URL}/pricing`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Parts Passport",
          url: `${SITE_URL}/parts-passport`,
        },
      },
    ],
  },
  email: "ops@aircraftprogram.com",
  telephone: "+44 7402 465 194",
  contactPoint: [
    {
      "@type": "ContactPoint",
      name: "24/7 AOG desk",
      contactType: "customer service",
      telephone: "+44 7402 465 194",
      email: "aog@aircraftprogram.com",
      areaServed: "Worldwide",
      availableLanguage: "English",
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    },
  ],
  founder: { "@type": "Person", name: "James Moon" },
  sameAs: ["https://linkedin.com/company/aircraft-program"],
};

export const WEBSITE_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path}`,
    })),
  };
}

export function articleLd(opts: {
  title: string;
  description: string;
  path: string;
  published: string;
  modified?: string;
}) {
  const url = `${SITE_URL}${opts.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    image: OG_IMAGE,
    datePublished: opts.published,
    dateModified: opts.modified ?? opts.published,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: url,
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

/**
 * Product markup for a part number page. There is no public price, so the
 * offer carries availability and condition only; Google may list the page
 * as "missing price" for product rich results, which does not affect ranking.
 */
export function partProductLd(opts: {
  partNumber: string;
  description: string;
  path: string;
  aircraftTypes?: string;
  /** Condition as shown, e.g. "Overhauled (OH)". */
  condition?: string;
  /** Raw condition code from the parts list, e.g. "OH". */
  conditionCode?: string;
  certStatus?: string;
  inStock: boolean;
}) {
  const url = `${SITE_URL}${opts.path}`;
  const condition = opts.conditionCode?.trim().toUpperCase();
  const itemCondition =
    condition === "NE" || condition === "NS"
      ? "https://schema.org/NewCondition"
      : condition === "OH" || condition === "RP"
        ? "https://schema.org/RefurbishedCondition"
        : condition
          ? "https://schema.org/UsedCondition"
          : undefined;
  const props: { "@type": "PropertyValue"; name: string; value: string }[] = [];
  if (opts.aircraftTypes)
    props.push({ "@type": "PropertyValue", name: "Aircraft", value: opts.aircraftTypes });
  if (opts.condition)
    props.push({ "@type": "PropertyValue", name: "Condition", value: opts.condition });
  if (opts.certStatus)
    props.push({ "@type": "PropertyValue", name: "Release certificate", value: opts.certStatus });
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: `${opts.partNumber} ${opts.description}`.trim(),
    mpn: opts.partNumber,
    sku: opts.partNumber,
    category: "Aircraft parts",
    description: `${opts.partNumber}${opts.description ? ` ${opts.description}` : ""}${
      opts.aircraftTypes ? ` for ${opts.aircraftTypes}` : ""
    }. Sourced and dispatched by the Aircraft Program 24/7 AOG desk.`,
    url,
    additionalProperty: props.length ? props : undefined,
    offers: {
      "@type": "Offer",
      url,
      availability: opts.inStock ? "https://schema.org/InStock" : "https://schema.org/BackOrder",
      itemCondition,
      seller: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Worldwide",
    },
  };
}
