/** Appendix presentation for Robotics Engineer data tab. */

import type { GlossaryEntry } from "./glossary";

export const ROBOTICS_ENGINEER_REQUIRED_FIGURES = ["Appendix A", "Appendix B", "S1"] as const;

export const ROBOTICS_ENGINEER_GLOSSARY: GlossaryEntry[] = [
  {
    label: "Distance",
    kind: "math",
    def: "Straight-line length between two coordinate points, √(Δx² + Δy²). Route minutes use that length and speed — the tab does not name a winner.",
    href: "https://www.khanacademy.org/math/geometry/hs-geo-analytic-geometry/hs-geo-distance-and-midpoints/v/distance-formula",
  },
];

export const ROBOTICS_ENGINEER_SOURCES = [
  {
    id: "S1",
    label: "Khan Academy — Distance formula",
    href: "https://www.khanacademy.org/math/geometry/hs-geo-analytic-geometry/hs-geo-distance-and-midpoints/v/distance-formula",
    note: "How site coordinates become a length. Not the route order.",
  },
] as const;

export const ROBOTICS_ENGINEER_IMAGES = [
  {
    src: "/images/robotics-engineer/train-derail.jpg",
    alt: "Passenger train beside derailment debris",
    caption: "National Archives derailment photograph. Crash-site context — not Ultron's survey and not a route winner.",
  },
] as const;

export function roboticsEngineerDataText(): string {
  return [
    "Recovery Site A",
    "Recovery Site B",
    "Recovery Site C",
    "Appendix A",
    "Appendix B",
    "S1",
    ...ROBOTICS_ENGINEER_GLOSSARY.map((g) => g.label),
    ...ROBOTICS_ENGINEER_IMAGES.map((img) => img.src),
  ].join(" ");
}

export function missingRoboticsEngineerFigures(text: string): string[] {
  return ROBOTICS_ENGINEER_REQUIRED_FIGURES.filter((fig) => !text.includes(fig));
}

export function roboticsEngineerPresentationGaps(): string[] {
  return missingRoboticsEngineerFigures(roboticsEngineerDataText());
}
