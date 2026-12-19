/** Appendix presentation for Travel Planner data tab. */

import type { GlossaryEntry } from "./glossary";

export const TRAVEL_PLANNER_REQUIRED_FIGURES = ["Appendix A", "Appendix C", "Appendix D", "S1"] as const;

export const TRAVEL_PLANNER_GLOSSARY: GlossaryEntry[] = [
  {
    label: "Percent",
    kind: "math",
    def: "Gina's standing deals are percents off list price: 2% or 6% on tickets, 8.5% on hotels, then a 4% agency fee. The tab does not print a grand total.",
    href: "https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-ratios-prop-topic",
  },
];

export const TRAVEL_PLANNER_SOURCES = [
  {
    id: "S1",
    label: "MickeyVisit \u2014 Universal Studios Hollywood ticket prices",
    href: "https://mickeyvisit.com/universal-studios-hollywood-ticket-prices/",
    note: "Lowest-tier 1-day list prices used in Appendix C. Not a booked total.",
  },
] as const;

export const TRAVEL_PLANNER_IMAGES = [
  {
    src: "/images/travel-planner/theme-park.jpg",
    alt: "Theme park entrance",
    caption: "Theme-park entrance. California-trip context \u2014 not the Betteridge booking and not a plan winner.",
  },
] as const;

export function travelPlannerDataText(): string {
  return [
    "Appendix A",
    "Appendix C",
    "Appendix D",
    "S1",
    "Percent",
    ...TRAVEL_PLANNER_GLOSSARY.map((g) => g.label),
    ...TRAVEL_PLANNER_IMAGES.map((img) => img.src),
  ].join(" ");
}

export function missingTravelPlannerFigures(text: string): string[] {
  return TRAVEL_PLANNER_REQUIRED_FIGURES.filter((fig) => !text.includes(fig));
}

export function travelPlannerPresentationGaps(): string[] {
  return missingTravelPlannerFigures(travelPlannerDataText());
}
