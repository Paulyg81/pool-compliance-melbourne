import {
  SITE_NAME,
  SITE_URL,
  OPERATOR_NAME,
  PHONE_NUMBER_TEL,
  SHOW_PHONE,
  SUBURBS,
} from "../config";
import type { Service } from "../config";

// Referral service, not a storefront: described as an Organization (not a
// LocalBusiness with an address), since we don't inspect or meet customers ourselves.
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    alternateName: OPERATOR_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    ...(SHOW_PHONE ? { telephone: `+61${PHONE_NUMBER_TEL.replace(/^0/, "")}` } : {}),
    areaServed: [
      { "@type": "City", name: "Melbourne" },
      ...SUBURBS.map((s) => ({ "@type": "Place", name: `${s.name}, VIC` })),
    ],
    description:
      "Referral service connecting Melbourne pool and spa owners with independent, BPC-registered barrier compliance inspectors. Form 23 Certificate of Barrier Compliance issued by the inspector on pass.",
  };
}

export function serviceSchema(service: Service, url: string, areaName?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    name: service.name,
    description: service.metaDescription,
    url,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: areaName
      ? { "@type": "Place", name: `${areaName}, VIC` }
      : { "@type": "City", name: "Melbourne" },
  };
}

export type FaqItem = { question: string; answer: string };

export function faqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  url: string;
  datePublished: Date;
  dateModified?: Date;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    datePublished: opts.datePublished.toISOString(),
    dateModified: (opts.dateModified ?? opts.datePublished).toISOString(),
    image: `${SITE_URL}/og-image.png`,
    inLanguage: "en-AU",
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#business` },
    mainEntityOfPage: opts.url,
  };
}

export type BreadcrumbItem = { name: string; url: string };

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
