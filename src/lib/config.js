// Single source for product name, domain and limits.
export const SITE = {
  name: "ContextAny",
  domain: "contextany.com",
  url: process.env.NEXT_PUBLIC_BASE_URL || "https://contextany.com",
  tagline: "One memory, every agent.",
  contactEmail: "support@contextany.com",
  legalUpdated: "November 30, 2026",
};

export const LIMITS = {
  // global + persona + named never exceeds 32k combined.
  layerMaxChars: { global: 12000, persona: 6000, named: 14000 },
  descriptionMaxChars: 160,
  nameMaxChars: 80,
  personasPerUser: 20,
  contextsPerPersona: 100,
};

// Alphabetical; the home page shows them in this order.
export const CATEGORIES = [
  "Business",
  "Coding",
  "Design",
  "Family",
  "Life",
  "Marketing",
  "Personal",
  "Product",
  "Productivity & Career",
  "Research & Learning",
  "Sales & Support",
  "Writing",
];

// Category selected by default on the library home page.
export const DEFAULT_CATEGORY = "Personal";

// Added to every served context so unfilled fields never derail the AI.
export const PLACEHOLDER_NOTE =
  "Anything in [square brackets] is an unfilled placeholder. Ignore it, use sensible defaults instead, and do not ask me to fill it in unless the task truly cannot proceed without it.";
