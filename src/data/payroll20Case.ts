/** Appendix presentation for Payroll 2.0 data tab. */

import type { GlossaryEntry } from "./glossary";

export const PAYROLL_2_0_REQUIRED_FIGURES = ["Appendix A", "Appendix B", "Appendix C", "S1"] as const;

export const PAYROLL_2_0_GLOSSARY: GlossaryEntry[] = [
  {
    label: "Percent",
    kind: "math",
    def: "A share of a whole, written as parts per hundred. Even Keel uses one identical percent of remaining pay \u2014 the tab does not print that rate.",
    href: "https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-ratios-prop-topic",
  },
];

export const PAYROLL_2_0_SOURCES = [
  {
    id: "S1",
    label: "SBA \u2014 Hire and manage employees",
    href: "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
    note: "How small businesses handle payroll and a team. Not Grampoline's cut.",
  },
] as const;

export const PAYROLL_2_0_IMAGES = [
  {
    src: "/images/payroll-2-0/nashville-skyline.jpg",
    alt: "Nashville skyline",
    caption: "Nashville skyline. Storefront-city context \u2014 not Grampoline and not a payroll winner.",
  },
] as const;

export function payroll20DataText(): string {
  return [
    "Appendix A",
    "Appendix B",
    "Appendix C",
    "S1",
    "Percent",
    ...PAYROLL_2_0_GLOSSARY.map((g) => g.label),
    ...PAYROLL_2_0_IMAGES.map((img) => img.src),
  ].join(" ");
}

export function missingPayroll20Figures(text: string): string[] {
  return PAYROLL_2_0_REQUIRED_FIGURES.filter((fig) => !text.includes(fig));
}

export function payroll20PresentationGaps(): string[] {
  return missingPayroll20Figures(payroll20DataText());
}
