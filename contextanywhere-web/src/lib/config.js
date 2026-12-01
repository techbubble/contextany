// Single source for product name, domain and limits.
export const SITE = {
  name: "ContextAnywhere",
  domain: "contextanywhere.com",
  url: process.env.NEXT_PUBLIC_BASE_URL || "https://contextanywhere.com",
  tagline: "One memory, every agent.",
};

export const LIMITS = {
  combinedMaxChars: 32000,
  combinedWarnChars: 16000,
  descriptionMaxChars: 160,
  nameMaxChars: 80,
  personasPerUser: 20,
  contextsPerPersona: 100,
};
