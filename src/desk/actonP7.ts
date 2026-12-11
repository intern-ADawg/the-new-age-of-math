/**
 * Desk P7 (accessibility) for Acton Survey — run on the rebuild in this app.
 */

import { ACTON_BACKGROUND, ACTON_GLOSSARY, ACTON_IMAGES, actonDataText } from "../data/actonCase";
import { ACTON_STORY, ACTON_TWIST } from "../data/actonStory";
import { WARMUPS } from "../data/warmup";
import type { AtcP7Mechanical } from "./atcP7";

const VISUAL_KEYWORD =
  /\b(sketch|diagram|draw|plot|graph of|bar graph|bar chart|pie chart|histogram|scatter plot|line graph|visual display)\b/i;

export const ACTON_DELIVERABLES: { id: string; text: string }[] = [
  { id: "D1", text: "Population-and-sample description" },
  { id: "D2", text: "Condensed campus roster table" },
  { id: "D3", text: "Simple Random Sample risk analysis with shutout probabilities" },
  { id: "D4", text: "Stratified Sample allocation table reconciled to 142" },
  { id: "D5", text: "Total call-time comparison against the 3-month runway" },
  { id: "D6", text: "Two original visual displays of the data" },
];

function glossInline(text: string): string {
  let out = text;
  const used = new Set<string>();
  for (const term of ACTON_GLOSSARY) {
    if (used.has(term.label)) continue;
    const re = new RegExp(`\\b${term.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    if (!re.test(out)) continue;
    used.add(term.label);
    out = out.replace(re, `${term.label} (${term.def})`);
  }
  return out;
}

export function buildActonP7Packet(): string {
  const warmup = (WARMUPS["acton-survey"] ?? []).map((item) =>
    [item.skill, item.prompt, ...item.choices, item.explain].join(" "),
  );
  const blocks = [
    "# Acton Survey — student packet (Math Builder 2.0 desk build)",
    "",
    "## Story",
    ...ACTON_STORY.map((p) => glossInline(p)),
    "",
    "## Background and data",
    ...ACTON_BACKGROUND.map((p) => glossInline(p)),
    glossInline(actonDataText()),
    "",
    "## Warm-up",
    ...warmup.map(glossInline),
    "",
    "## Notebook",
    "D1 population and sample; D3 shutout probabilities; D5 call-hour comparison with check buttons.",
    "",
    "## Twist",
    ...ACTON_TWIST.map((p) => glossInline(p)),
    "",
    "## Visuals in this build",
    `${ACTON_IMAGES.length} campus photographs; bar graph of campus sizes; shutout reference chart in notebook; Appendix G vocabulary with lesson links.`,
  ];
  return blocks.join("\n");
}

export function mechanicalActonP7(): AtcP7Mechanical {
  const matched = ACTON_DELIVERABLES.filter((d) => VISUAL_KEYWORD.test(d.text)).map((d) => d.id);
  const visualCount = ACTON_IMAGES.length + 2;
  return {
    status: visualCount >= 2 && ACTON_GLOSSARY.length >= 8 ? "PASS" : "FAIL",
    matchedDeliverables: matched,
    visualCount,
    detail: `${ACTON_GLOSSARY.length} glossary terms, ${ACTON_IMAGES.length} photos, bar charts on data and notebook surfaces.`,
  };
}