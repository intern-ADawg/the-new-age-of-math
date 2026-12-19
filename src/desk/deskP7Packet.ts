/**
 * Student packet text for desk P7 cold-reads on Hero rebuilds.
 * Gloss uses CASE_TERMS (same definitions as CaseTerms hovers on /case/:id).
 */

import { WARMUPS } from "../data/warmup";
import { glossCaseTerms } from "./deskP7Common";
import { ATC_BACKGROUND, ATC_IMAGES, atcDataText } from "../data/atcCase";
import { ATC_STORY, ATC_TWIST } from "../data/atcStory";
import { ACTON_BACKGROUND, ACTON_IMAGES, actonDataText } from "../data/actonCase";
import { ACTON_STORY, ACTON_TWIST } from "../data/actonStory";
import { COLD_CHAIN_STORY, COLD_CHAIN_TWIST } from "../data/coldChainStory";
import { coldChainDataText, COLD_CHAIN_IMAGES } from "../data/coldChainCase";
import { NAVIGATION_STORY, NAVIGATION_TWIST } from "../data/navigationStory";
import { navigationDataText, NAVIGATION_IMAGES, NAVIGATION_SEGMENTS } from "../data/navigationCase";
import { ROBOTICS_ENGINEER_STORY, ROBOTICS_ENGINEER_TWIST } from "../data/roboticsEngineerStory";
import { roboticsEngineerDataText, ROBOTICS_ENGINEER_IMAGES } from "../data/roboticsEngineerCase";
import { AIRPLANE_MANUFACTURER_STORY, AIRPLANE_MANUFACTURER_TWIST } from "../data/airplaneManufacturerStory";
import { airplaneManufacturerDataText, AIRPLANE_MANUFACTURER_IMAGES } from "../data/airplaneManufacturerCase";
import { ELECTORAL_COLLEGE_STORY, ELECTORAL_COLLEGE_TWIST } from "../data/electoralCollegeStory";
import { electoralCollegeDataText, ELECTORAL_COLLEGE_IMAGES } from "../data/electoralCollegeCase";
import { GERRYMANDERING_STORY, GERRYMANDERING_TWIST } from "../data/gerrymanderingStory";
import { gerrymanderingDataText, GERRYMANDERING_IMAGES } from "../data/gerrymanderingCase";
import {
  GERRYMANDERING_CONTEXT,
  GERRYMANDERING_DECISION_QUESTION,
  GERRYMANDERING_OPTION_A_INSIGHT,
  GERRYMANDERING_OPTION_B_INSIGHT,
  GERRYMANDERING_PRIMARY_METRIC,
} from "../data/gerrymanderingDilemma";
import { FAMILY_TRIP_STORY, FAMILY_TRIP_TWIST } from "../data/familyTripStory";
import { familyTripDataText, FAMILY_TRIP_IMAGES } from "../data/familyTripCase";
import { WILDFIRE_STORY, WILDFIRE_TWIST } from "../data/wildfireStory";
import { wildfireDataText, WILDFIRE_IMAGES } from "../data/wildfireCase";
import { PAYROLL_2_0_STORY, PAYROLL_2_0_TWIST } from "../data/payroll20Story";
import { payroll20DataText, PAYROLL_2_0_IMAGES } from "../data/payroll20Case";
import { NUCLEAR_WASTE_STORY, NUCLEAR_WASTE_TWIST } from "../data/nuclearWasteStory";
import { nuclearWasteDataText, NUCLEAR_WASTE_IMAGES } from "../data/nuclearWasteCase";
import { HOUSE_PLANS_STORY, HOUSE_PLANS_TWIST } from "../data/housePlansStory";
import { housePlansDataText, HOUSE_PLANS_IMAGES } from "../data/housePlansCase";
import { TRAVEL_PLANNER_STORY, TRAVEL_PLANNER_TWIST } from "../data/travelPlannerStory";
import { travelPlannerDataText, TRAVEL_PLANNER_IMAGES } from "../data/travelPlannerCase";
import { CINEMA_STORY, CINEMA_TWIST } from "../data/cinemaStory";
import { cinemaDataText, CINEMA_IMAGES } from "../data/cinemaCase";

const GERRYMANDERING_DATA_EXTRAS = [
  "MA1 — Only the population share of the valley sent to each district is fixed.",
  "MA2 — Every region's 2020 House two-party vote share matches the statewide combined two-party share, with equal turnout.",
  "MA3 — People moved out of a county have the same share under age 18 as that county overall.",
  "Figure F-1. Idaho's 44 counties, colored by the case's three regions.",
  "Figure F-2. The Treasure Valley (Ada + Canyon) enlarged.",
];

type PacketPart = {
  story: string[];
  twist: string[];
  dataText: string;
  images: readonly { src: string; caption?: string; alt?: string }[];
  dilemma?: string[];
  deliverables?: { id: string; text: string }[];
};

const PARTS: Record<string, PacketPart> = {
  "air-traffic-controller": {
    story: ATC_STORY,
    twist: ATC_TWIST,
    dataText: [...ATC_BACKGROUND, atcDataText()].join("\n"),
    images: ATC_IMAGES,
    deliverables: [
      { id: "D4", text: "A side-by-side comparison table, in both gallons and liters" },
      { id: "D5", text: "recommended long-range cruise setting (KIAS)" },
    ],
  },
  "acton-survey": {
    story: ACTON_STORY,
    twist: ACTON_TWIST,
    dataText: [...ACTON_BACKGROUND, actonDataText()].join("\n"),
    images: ACTON_IMAGES,
    deliverables: [{ id: "D6", text: "Two original visual displays of the data" }],
  },
  "cold-chain": {
    story: COLD_CHAIN_STORY,
    twist: COLD_CHAIN_TWIST,
    dataText: coldChainDataText(),
    images: COLD_CHAIN_IMAGES,
  },
  navigation: {
    story: NAVIGATION_STORY,
    twist: NAVIGATION_TWIST,
    dataText: [
      navigationDataText(),
      "Portfolio13_Modus03 layout — segment table over the published map graphic; not a live GPS capture of Modus.",
      ...NAVIGATION_SEGMENTS.map((r) => `Seg ${r.seg} ${r.street} ${r.type} ${r.distMi} mi limit ${r.limitMph} mph stops ${r.stops}`),
    ].join("\n"),
    images: NAVIGATION_IMAGES,
  },
  "robotics-engineer": {
    story: ROBOTICS_ENGINEER_STORY,
    twist: ROBOTICS_ENGINEER_TWIST,
    dataText: roboticsEngineerDataText(),
    images: ROBOTICS_ENGINEER_IMAGES,
  },
  "airplane-manufacturer": {
    story: AIRPLANE_MANUFACTURER_STORY,
    twist: AIRPLANE_MANUFACTURER_TWIST,
    dataText: airplaneManufacturerDataText(),
    images: AIRPLANE_MANUFACTURER_IMAGES,
  },
  "electoral-college": {
    story: ELECTORAL_COLLEGE_STORY,
    twist: ELECTORAL_COLLEGE_TWIST,
    dataText: electoralCollegeDataText(),
    images: ELECTORAL_COLLEGE_IMAGES,
  },
  gerrymandering: {
    story: GERRYMANDERING_STORY,
    twist: GERRYMANDERING_TWIST,
    dataText: [gerrymanderingDataText(), ...GERRYMANDERING_DATA_EXTRAS].join("\n"),
    images: GERRYMANDERING_IMAGES,
    dilemma: [
      GERRYMANDERING_CONTEXT,
      GERRYMANDERING_PRIMARY_METRIC,
      GERRYMANDERING_DECISION_QUESTION,
      GERRYMANDERING_OPTION_A_INSIGHT,
      GERRYMANDERING_OPTION_B_INSIGHT,
    ],
  },
  "family-trip": {
    story: FAMILY_TRIP_STORY,
    twist: FAMILY_TRIP_TWIST,
    dataText: familyTripDataText(),
    images: FAMILY_TRIP_IMAGES,
  },
  wildfire: {
    story: WILDFIRE_STORY,
    twist: WILDFIRE_TWIST,
    dataText: wildfireDataText(),
    images: WILDFIRE_IMAGES,
  },
  "payroll-2-0": {
    story: PAYROLL_2_0_STORY,
    twist: PAYROLL_2_0_TWIST,
    dataText: payroll20DataText(),
    images: PAYROLL_2_0_IMAGES,
  },
  "nuclear-waste": {
    story: NUCLEAR_WASTE_STORY,
    twist: NUCLEAR_WASTE_TWIST,
    dataText: nuclearWasteDataText(),
    images: NUCLEAR_WASTE_IMAGES,
  },
  "house-plans": {
    story: HOUSE_PLANS_STORY,
    twist: HOUSE_PLANS_TWIST,
    dataText: housePlansDataText(),
    images: HOUSE_PLANS_IMAGES,
  },
  "travel-planner": {
    story: TRAVEL_PLANNER_STORY,
    twist: TRAVEL_PLANNER_TWIST,
    dataText: travelPlannerDataText(),
    images: TRAVEL_PLANNER_IMAGES,
  },
  cinema: {
    story: CINEMA_STORY,
    twist: CINEMA_TWIST,
    dataText: cinemaDataText(),
    images: CINEMA_IMAGES,
  },
};

export const DESK_P7_CASE_IDS = Object.keys(PARTS);

export function deskP7PacketParts(caseId: string): PacketPart | null {
  return PARTS[caseId] ?? null;
}

export function deskP7VisualCount(caseId: string): number {
  const part = PARTS[caseId];
  if (!part) return 0;
  return part.images.length + 2;
}

export function buildDeskP7Packet(caseId: string): string {
  const part = PARTS[caseId];
  if (!part) {
    throw new Error(`No desk P7 packet for ${caseId}`);
  }
  const gloss = (text: string) => glossCaseTerms(caseId, text);
  const warmup = (WARMUPS[caseId] ?? []).map((item) =>
    [item.skill, item.prompt, ...item.choices, item.explain].join(" "),
  );
  const notebook = (part.deliverables ?? []).map((d) => `${d.id}: ${d.text}`).join("\n");
  const blocks = [
    `# ${caseId} — student packet (Math Builder 2.0 desk build, CaseTerms gloss)`,
    "",
    "## Overview",
    ...part.story.map(gloss),
    "",
    ...(part.dilemma?.length
      ? ["## Dilemma", ...part.dilemma.map(gloss), ""]
      : []),
    "## Background and data",
    gloss(part.dataText),
    "",
    "## Warm-up",
    ...warmup.map(gloss),
    "",
    ...(notebook
      ? ["## Notebook deliverables", notebook, ""]
      : []),
    "## Twist",
    ...part.twist.map(gloss),
    "",
    "## Visuals present in this app build",
    `Photographs and diagrams: ${part.images.length} credited images; story/twist photo film surfaces with beat photographs.`,
  ];
  return blocks.join("\n");
}