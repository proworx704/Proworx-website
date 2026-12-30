import content from "@/data/siteContent.json";

// Default values. Anything set in src/data/siteContent.json overrides these.
const DEFAULTS: Record<string, string> = {
  appName: "ProWorx Detailing",
  phone: "(980) 272-1903",
  phoneLink: "tel:+19802721903",
  email: "detailing@proworxdetailing.com",
  address: "3008 Collaroy Rd, Waxhaw, NC 28173",
  instagramUrl: "https://www.instagram.com/proworxdetailing/",
  facebookUrl: "https://www.facebook.com/proworxdetailing",
  googleBusinessUrl: "https://g.page/proworxdetailing",
  giftCardsUrl: "https://ops.proworxdetailing.com/gift",
  bookingUrl: "https://ops.proworxdetailing.com/schedule",
  ceramicDepositUrl: "https://ops.proworxdetailing.com/schedule",
  ceramicDeposit1yr: "",
  ceramicDeposit3yr: "",
  ceramicDeposit5yr: "",
  ceramicDepositInfinite1: "",
  ceramicDepositInfinite2: "",
  // wisetackUrl removed — Affirm financing is now used instead
  // Per-section booking links (empty = use /book page)
  bookingUrlFullDetail: "",
  bookingUrlInterior: "",
  bookingUrlExterior: "",
  bookingUrlAddOns: "",
  bookingUrlPaintCorrection: "",
  bookingUrlHomeCta: "",
  hoursWeekday: "9:30 AM – 6:00 PM",
  hoursSaturday: "9:30 AM – 3:00 PM",
  hoursSunday: "Closed",
  // CTA widget URLs
  "widgetUrl:header-book-now": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:homepage-cta": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:paint-correction-cta": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:boat-detail-cta": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:maintenance-booking": "https://ops.proworxdetailing.com/schedule",
  // Boat widget URLs
  "widgetUrl:basic-boat-wash": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:interior-boat-detail": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:full-boat-detail": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:exterior-boat-detail": "https://ops.proworxdetailing.com/schedule",
  // Boat correction tiers (update these once new Square catalog items are live)
  "widgetUrl:boat-1step-polish": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:boat-2step-correction": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:boat-multistage-correction": "https://ops.proworxdetailing.com/schedule",
  // Boat ceramic — GYEON Q²R GelCoat (single option, replaces 2yr/5yr)
  "widgetUrl:boat-ceramic-gelcoat": "https://ops.proworxdetailing.com/schedule",
  // Detailing package widget URLs (used by ServicesPage slug-based lookup)
  "widgetUrl:standard-inside-out": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:elite-inside-out": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:standard-interior": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:ceramic-interior": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:standard-exterior": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:ceramic-exterior": "https://ops.proworxdetailing.com/schedule",
  // Membership widget URLs
  "widgetUrl:membership-exterior": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:membership-interior": "https://ops.proworxdetailing.com/schedule",
  "widgetUrl:membership-full": "https://ops.proworxdetailing.com/schedule",
  // Membership subscribe/checkout URLs (yearly subscription links)
  "subscribeUrl:membership-exterior": "https://ops.proworxdetailing.com/schedule/membership",
  "subscribeUrl:membership-interior": "https://ops.proworxdetailing.com/schedule/membership",
  "subscribeUrl:membership-full": "https://ops.proworxdetailing.com/schedule/membership",
  "subscribeUrl:membership-ceramic-exterior": "https://ops.proworxdetailing.com/schedule/membership",
  "subscribeUrl:membership-ceramic-io": "https://ops.proworxdetailing.com/schedule/membership",
};

export type ServiceItem = {
  category: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  order: number;
};

const CONFIG: Record<string, string> = {
  ...DEFAULTS,
  ...(content.siteConfig as Record<string, string>),
};

const SERVICES: Record<string, ServiceItem[]> = {};
for (const item of content.services as ServiceItem[]) {
  if (!SERVICES[item.category]) SERVICES[item.category] = [];
  SERVICES[item.category].push(item);
}
for (const list of Object.values(SERVICES)) {
  list.sort((a, b) => a.order - b.order);
}

/** Site settings (contact info, links, hours). Edit src/data/siteContent.json. */
export function useSiteConfig() {
  return { config: CONFIG, isLoading: false };
}

/** Services grouped by category. Edit src/data/siteContent.json. */
export function useServices() {
  return { services: SERVICES, isLoading: false };
}
