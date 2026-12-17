// Shareable deep-link slugs for homepage topics (?topic=<slug>).
// Slugs follow the Week-1 fix-pack URL map; topic ids stay unchanged
// internally so bookmarks/favourites keep working.
export const TOPIC_SLUGS: Record<string, string> = {
  "test-series": "test-series",
  industry: "dairy-industry",
  "fssai-standards": "fssai-standards",
  "quality-concept": "quality-concepts",
  microbiology: "microbiology",
  audits: "audits",
  "validation-verification": "validation-verification",
  "expert-support": "expert-support",
  calibration: "calibration",
  "lab-equipments": "lab-equipments",
  "milk-chemistry": "milk-chemistry",
  "lab-calculations": "lab-calculations",
  "production-calculations": "production-calculations",
  adulteration: "adulteration",
  "solutions-prep": "solutions-preparation",
  "compositional-analysis": "compositional-analysis",
  "food-testing": "food-testing",
  "water-testing": "water-testing",
  "packaging-testing": "packaging-testing",
  chromatography: "chromatography",
  std1: "standardization-i",
  std2: "advanced-standardization",
  processing: "dairy-processing",
  "milk-handling": "milk-handling",
  "products-processing": "products-processing",
  "cip-process": "cip-process",
  etp: "etp",
  "pest-control": "pest-control",
  "about-us": "about-us",
  "resume-maker": "resume-builder",
  "job-launchpad": "dairy-jobs",
  "sarathi-bot": "ai-assistant",
};

// Legacy/alternate slugs that may exist in old links or search indexes.
// They resolve to the same topic so shared URLs never open a blank page.
export const TOPIC_SLUG_ALIASES: Record<string, string> = {
  "quality-assurance": "quality-concept",
  "adulteration-detection": "adulteration",
  quality: "quality-concept",
  jobs: "job-launchpad",
  standardization: "std2",
};

export const SLUG_TO_TOPIC_ID: Record<string, string> = {
  ...Object.fromEntries(
    Object.entries(TOPIC_SLUGS).map(([id, slug]) => [slug, id]),
  ),
  ...TOPIC_SLUG_ALIASES,
};

export function topicDeepLink(id: string): string {
  const slug = TOPIC_SLUGS[id] ?? id;
  return `/?topic=${slug}`;
}
