// Monetization config. Fill affiliate links after joining programs
// (e.g. Amazon Associates) — section stays hidden while empty.
export const ADSENSE_CLIENT = "ca-pub-1786473188592937";
// Manual ad unit slot IDs from AdSense dashboard (Ads > By ad unit).
// Set via env: NEXT_PUBLIC_ADSENSE_SLOT_HOME / _JOBS / _TOPIC / _TOOLS
// Until set, Auto Ads (enabled in AdSense) places ads automatically.
export const AD_SLOTS: Record<string, string | undefined> = {
  home: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME,
  jobs: process.env.NEXT_PUBLIC_ADSENSE_SLOT_JOBS,
  topic: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOPIC,
  tools: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOLS,
};
export interface AffiliateItem { title: string; description: string; url: string; }
export const AFFILIATE_RESOURCES: AffiliateItem[] = [
  // Example (add real affiliate links with your tag):
  // { title: "Dairy Technology Books", description: "...", url: "https://www.amazon.in/...?tag=YOURTAG-21" },
];

// --- Employer / services / digital products (config-driven) ---
export const CONTACT_EMAIL = "saurabhthakur8080@gmail.com";
export const WHATSAPP_NUMBER = ""; // e.g. "919999999999" — set to enable WhatsApp booking
export const JOB_LISTING_PLANS = [
  { name: "Standard Job Post", price: 0, days: 30, features: ["Listed in Live Jobs feed", "Direct apply link to your email/portal"] },
  { name: "Featured Job", price: 499, days: 30, features: ["Highlighted at the top of Jobs", "Featured badge", "Shared with DairyHub audience"] },
  { name: "Sponsored Listing", price: 999, days: 30, features: ["Top Sponsored slot in Jobs", "Homepage visibility", "Priority support"] },
];
export interface SponsoredJob { title: string; company: string; location: string; applyUrl: string; }
export const SPONSORED_JOBS: SponsoredJob[] = []; // add paid listings here
export const PAID_SERVICES = [
  { name: "Resume Review", price: 299, unit: "per resume", description: "Expert review of your dairy/food resume with written corrections and ATS suggestions." },
  { name: "1:1 Mock Interview", price: 499, unit: "45-min session", description: "Live mock interview with an industry expert for QA, Production, Lab or R&D roles, with feedback." },
  { name: "Expert Consultation", price: 799, unit: "60-min session", description: "One-to-one guidance on plant problems, quality systems, career planning or project setup." },
];
export interface DigitalProduct { title: string; description: string; price: number; url: string; }
export const DIGITAL_PRODUCTS: DigitalProduct[] = []; // SOP packs, formats, notes — add when ready
