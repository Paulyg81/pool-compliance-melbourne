import {
  SITE_NAME,
  SITE_URL,
  OPERATOR_NAME,
  PHONE_NUMBER_TEL,
  SHOW_PHONE,
  SUBURBS,
} from "../config";
import type { Service } from "../config";

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    alternateName: OPERATOR_NAME,
    url: SITE_URL,
    ...(SHOW_PHONE ? { telephone: `+61${PHONE_NUMBER_TEL.replace(/^0/, "")}` } : {}),
    address: {
      "@type": "PostalAddress",
      addressRegion: "VIC",
      addressCountry: "AU",
    },
    areaServed: SUBURBS.map((s) => ({ "@type": "City", name: s.name })),
    description:
      "Referral service connecting Melbourne pool and spa owners with independent, BPC-registered barrier compliance inspectors. Form 23 Certificate of Barrier Compliance issued by the inspector on pass.",
  };
}

export function serviceSchema(service: Service, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    name: service.name,
    description: service.metaDescription,
    url,
    provider: {
      "@type": "LocalBusiness",
      name: SITE_NAME,
      ...(SHOW_PHONE ? { telephone: `+61${PHONE_NUMBER_TEL.replace(/^0/, "")}` } : {}),
    },
    areaServed: {
      "@type": "State",
      name: "Victoria",
    },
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
    author: { "@type": "Organization", name: OPERATOR_NAME },
    publisher: { "@type": "Organization", name: OPERATOR_NAME },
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
