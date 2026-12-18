// Central configuration for PoolComplianceMelbourne.com.au
// Phone and email are hidden site-wide (SHOW_PHONE / SHOW_EMAIL) until they are live.
// The quote form is the only contact channel for now.

export const SITE_URL = "https://poolcompliancemelbourne.com.au";
export const SITE_NAME = "Pool Compliance Melbourne";
export const OPERATOR_NAME = "CertCycle";

// Hidden on the site while false: every "Call" button points to the quote form instead.
export const SHOW_PHONE = false;
export const PHONE_NUMBER = "1300 765 432";
export const PHONE_NUMBER_TEL = "1300765432";

// GHL inbound webhook (workflow "PCM - Website Quote Form").
export const FORM_WEBHOOK_URL = "https://services.leadconnectorhq.com/hooks/ktQAr7OlkQWpht4OZtYn/webhook-trigger/489b487e-e19d-4043-ae2d-ea5b2f695cc5";

// Referral model: we don't set prices or perform inspections. The inspector
// quotes, schedules, invoices and issues the Form 23 directly with the customer.
// Never add a dollar figure for our service anywhere on the site.
export const PRICING_NOTE =
  "Pricing is provided directly by your local inspector and is typically competitive. Get a free quote below.";
export const DISCLOSURE =
  "Pool Compliance Melbourne connects Melbourne pool and spa owners with independent, BPC-registered pool safety inspectors. We do not perform inspections ourselves. Your inspector handles scheduling, pricing and the Form 23 certificate directly with you.";

export const BUSINESS_HOURS = "Mon–Sat, 7am–6pm";
export const SCHEDULING_WINDOW = "48 hours";

// Hidden while false: the domain has no mail server yet, so this address cannot receive email.
export const SHOW_EMAIL = false;
export const EMAIL = "bookings@poolcompliancemelbourne.com.au";

export const ABN = "00 000 000 000"; // Placeholder — replace with registered ABN.

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  summary: string;
};

export const SERVICES: Service[] = [
  {
    slug: "pool-barrier-inspection",
    name: "Pool Barrier Inspection",
    shortName: "Pool Barrier Inspection",
    metaTitle: "Pool Barrier Inspection Melbourne | Form 23",
    metaDescription:
      "Get connected with a BPC-registered pool barrier inspector anywhere in Melbourne. Form 23 issued on pass. Request a free, no-obligation quote today.",
    h1: "Pool Barrier Inspection Melbourne",
    summary:
      "A full compliance inspection of your pool fence, gates and surrounds against the Victorian barrier standard, carried out by an independent BPC-registered inspector, with a Form 23 issued if it passes.",
  },
  {
    slug: "form-23-certificate",
    name: "Form 23 Certificate of Barrier Compliance",
    shortName: "Form 23 Certificate",
    metaTitle: "Form 23 Certificate Melbourne | Barrier Compliance",
    metaDescription:
      "Get your Form 23 Certificate of Barrier Compliance from a BPC-registered inspector, issued on the spot when your barrier passes. Request a free quote.",
    h1: "Form 23 Certificate of Barrier Compliance",
    summary:
      "The Form 23 is the legal document that proves your pool or spa barrier meets the Victorian safety standard. Your inspector issues it on the spot when your barrier passes.",
  },
  {
    slug: "spa-barrier-inspection",
    name: "Spa Barrier Inspection",
    shortName: "Spa Barrier Inspection",
    metaTitle: "Spa Barrier Inspection Melbourne | Form 23",
    metaDescription:
      "Above-ground spas and portable spas with water over 300mm deep need a compliant barrier too. Get connected with a BPC-registered spa inspector.",
    h1: "Spa Barrier Inspection Melbourne",
    summary:
      "If your spa holds more than 300mm of water, Victorian law treats it the same as a swimming pool. We connect you with an inspector who checks spa barriers and issues Form 23 certificates.",
  },
  {
    slug: "pre-sale-pool-inspection",
    name: "Pre-Sale Pool Inspection",
    shortName: "Pre-Sale Inspection",
    metaTitle: "Pre-Sale Pool Inspection Melbourne | Vendors",
    metaDescription:
      "Selling a home with a pool in Victoria? You need a valid Form 23 before settlement. Get connected with a local inspector for a pre-sale barrier check.",
    h1: "Pre-Sale Pool Inspection Melbourne",
    summary:
      "Victorian vendors must provide a valid Certificate of Barrier Compliance before selling a property with a pool or spa. We connect you with an inspector so it's sorted before your campaign starts.",
  },
  {
    slug: "rental-pool-compliance",
    name: "Rental Pool Compliance",
    shortName: "Rental Compliance",
    metaTitle: "Rental Pool Compliance Melbourne | Landlords",
    metaDescription:
      "Landlords: keep rental pool barriers compliant with a BPC-registered inspection. Form 23 on pass, reminders before your renewal is due. Request a quote.",
    h1: "Rental Pool Compliance Inspection Melbourne",
    summary:
      "Landlords carry the same barrier compliance obligations as owner-occupiers. We connect landlords and agents with inspectors to keep certificates current across a portfolio.",
  },
  {
    slug: "re-inspection",
    name: "Pool Barrier Re-Inspection",
    shortName: "Re-Inspection",
    metaTitle: "Pool Barrier Re-Inspection Melbourne | Follow-Up Visit",
    metaDescription:
      "Failed your pool barrier inspection? Fix the listed issues, then get connected with a BPC-registered inspector for your follow-up visit. Free quote.",
    h1: "Pool Barrier Re-Inspection Melbourne",
    summary:
      "Plenty of barriers fail on the first visit. If yours does, fix the listed issues and we'll connect you with an inspector for the follow-up visit.",
  },
];

// Lightweight suburb index used for schema.org areaServed, nav lists and
// internal-linking blocks. Full page content lives in the `locations`
// content collection (src/content/locations/*.md).
export type SuburbRef = { slug: string; name: string };

export const SUBURBS: SuburbRef[] = [
  { slug: "brighton", name: "Brighton" },
  { slug: "bentleigh", name: "Bentleigh" },
  { slug: "beaumaris", name: "Beaumaris" },
  { slug: "black-rock", name: "Black Rock" },
  { slug: "caulfield", name: "Caulfield" },
  { slug: "glen-waverley", name: "Glen Waverley" },
  { slug: "wheelers-hill", name: "Wheelers Hill" },
  { slug: "templestowe", name: "Templestowe" },
  { slug: "doncaster", name: "Doncaster" },
  { slug: "balwyn", name: "Balwyn" },
  { slug: "kew", name: "Kew" },
  { slug: "berwick", name: "Berwick" },
  { slug: "narre-warren", name: "Narre Warren" },
  { slug: "cranbourne", name: "Cranbourne" },
  { slug: "frankston", name: "Frankston" },
  { slug: "mount-eliza", name: "Mount Eliza" },
  { slug: "point-cook", name: "Point Cook" },
  { slug: "tarneit", name: "Tarneit" },
  { slug: "werribee", name: "Werribee" },
  { slug: "essendon", name: "Essendon" },
  { slug: "mornington", name: "Mornington" },
  { slug: "rowville", name: "Rowville" },
  { slug: "ringwood", name: "Ringwood" },
  { slug: "greensborough", name: "Greensborough" },
  { slug: "sunbury", name: "Sunbury" },
  { slug: "pakenham", name: "Pakenham" },
  { slug: "croydon", name: "Croydon" },
  { slug: "keilor", name: "Keilor" },
  { slug: "hampton", name: "Hampton" },
  { slug: "mount-waverley", name: "Mount Waverley" },
  { slug: "camberwell", name: "Camberwell" },
  { slug: "blackburn", name: "Blackburn" },
  { slug: "cheltenham", name: "Cheltenham" },
  { slug: "eltham", name: "Eltham" },
  { slug: "ferntree-gully", name: "Ferntree Gully" },
  { slug: "hoppers-crossing", name: "Hoppers Crossing" },
  { slug: "sandringham", name: "Sandringham" },
  { slug: "hawthorn", name: "Hawthorn" },
  { slug: "ivanhoe", name: "Ivanhoe" },
  { slug: "taylors-lakes", name: "Taylors Lakes" },
  { slug: "officer", name: "Officer" },
  { slug: "carrum-downs", name: "Carrum Downs" },
  { slug: "craigieburn", name: "Craigieburn" },
  { slug: "mentone", name: "Mentone" },
  { slug: "mordialloc", name: "Mordialloc" },
  { slug: "heathmont", name: "Heathmont" },
  { slug: "strathmore", name: "Strathmore" },
  { slug: "diamond-creek", name: "Diamond Creek" },
  { slug: "vermont", name: "Vermont" },
  { slug: "mooroolbark", name: "Mooroolbark" },
  { slug: "lilydale", name: "Lilydale" },
  { slug: "donvale", name: "Donvale" },
  { slug: "mount-martha", name: "Mount Martha" },
  { slug: "boronia", name: "Boronia" },
];
