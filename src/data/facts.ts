/**
 * Single source for figures quoted in site copy. Content files in all six
 * locales read from here, so a number changes in one place. Prices are prose
 * in each locale; `scripts/check-facts.mjs` checks the copy against them.
 */

/** Prices and fees as of 2026-11-25. Every locale's copy must match these. */
export const prices = {
  whatsappGroupUsd: 0,
  dedicated: { minimumUsd: 250000, monthlyUsd: 1000, performanceFee: "25% of profits above the high-water mark" },
  researchPlansMonthlyUsd: { reports: 750, signals: 1000, mentorship: 5000 },
} as const;
