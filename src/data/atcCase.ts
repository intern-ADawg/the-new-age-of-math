/** Published Air Traffic Controller figures. The notebook results are not in this file. */

export const ATC_REQUIRED_FIGURES = [
  "1,200",
  "1,214",
  "66,500 kg",
  "139",
  "6,875",
  "26,025",
  "4.88",
  "18.5",
  "542 mph",
  "35,000 ft",
  "418 mph",
  "25,000 ft",
  "6.7",
  "3.04",
  "7.6",
  "0.736",
  "0.95",
  "1.4",
  "2.61",
  "3.5",
  "3.71",
  "3.75",
  "3.73",
  "3.76",
  "1130",
  "265",
  "MA1",
  "MA2",
  "MA3",
  "MA4",
  "S1",
  "S2",
  "S3",
  "S4",
  "S5",
  "S6",
  "Desirae Underwood",
  "Flight 862",
  "Typhoon Ignacio",
  "Mean",
  "How to find the mean of a set of data",
];

export const ATC_BACKGROUND = [
  "Desirae Underwood is the Seattle-Tacoma (SEA-TAC) air traffic controller now responsible for Alaska Airlines Flight 862 — a Boeing 737-800 that departed Kahului Airport (OGG), Maui, this morning bound for Seattle-Tacoma International Airport (SEA), carrying 139 passengers.",
  "Shortly after takeoff, while climbing through the edge of an approaching typhoon, the aircraft was struck by unexpected hail. The crew climbed above the weather, but one engine erupted in flames. They shut it down and the fire went out. Power to that engine could not be restored. Flight 862 is now at a lower altitude and a reduced cruising speed, on its one remaining engine.",
  "The instrument panel is showing fuel consumption well above what the aircraft should be burning on one engine, consistent with a fuel line damaged in the same hailstorm. The aircraft departed OGG with a full fuel tank. Some of that fuel is already gone, burned normally before the failure.",
  "The plane can turn back toward Operation Kahului Return, into the same typhoon, or continue toward Operation Golden Gate Divert, through clear air, to San Francisco International Airport (SFO). Both routes are flyable. Neither is free of risk.",
];

export const ATC_IMAGES = [
  {
    src: "/images/air-traffic-controller/sea-tac-tower.jpg",
    alt: "The Seattle-Tacoma control tower",
    caption: "The real Seattle-Tacoma control tower, photographed in 2006 from an Alaska Airlines flight. Photo: Walter Siegmund, Wikimedia Commons, CC BY-SA 3.0.",
  },
  {
    src: "/images/air-traffic-controller/alaska-737.jpg",
    alt: "An Alaska Airlines Boeing 737-800",
    caption: "A real Alaska Airlines Boeing 737-800, tail number N556AS, the same aircraft type as Flight 862. Photo: Aero Icarus, Wikimedia Commons, CC BY-SA 2.0.",
  },
  {
    src: "/images/air-traffic-controller/oakland-controller.jpg",
    alt: "An air traffic controller at a radar scope",
    caption: "A real air traffic controller at the Oakland Airport Control Tower, 1982. Photo: Garfield F. Jones / U.S. Department of Defense, public domain.",
  },
  {
    src: "/images/air-traffic-controller/ogg-sea-track.png",
    alt: "Historical flight track from Kahului to Seattle",
    caption: "A real historical FlightAware track of the planned OGG to SEA route. It does not show the SFO diversion.",
  },
  {
    src: "/images/air-traffic-controller/pacific-typhoons.png",
    alt: "Satellite view of Pacific storms Kilo, Ignacio, and Jimena",
    caption: "A real August 2015 satellite photograph of Kilo, Ignacio, and Jimena. This case's Typhoon Ignacio is fictional and differently dated. Source S6.",
  },
];

export const ATC_LEGS = [
  ["Current position → OGG (Option A, return)", "1,200"],
  ["Current position → SFO (Option B, divert)", "1,214"],
];

export const ATC_READINGS: [string, string, boolean][] = [
  ["0 m 00 s", "0.736", false],
  ["1 m 20 s", "0.95", false],
  ["2 m 15 s", "1.4", false],
  ["2 m 55 s", "2.61", false],
  ["3 m 40 s", "3.5", false],
  ["5 m 05 s", "3.71", true],
  ["5 m 40 s", "3.75", true],
  ["6 m 30 s", "3.73", true],
  ["7 m 10 s", "3.76", true],
];

export const ATC_AIRCRAFT = [
  ["Takeoff weight", "66,500 kg"],
  ["Passengers", "139"],
  ["Fuel tank capacity at takeoff", "6,875 US gal (26,025 L) — full tank"],
  ["Standard (two-engine) fuel burn", "4.88 US gal/seat/hr (18.5 L/seat/hr)"],
  ["Pre-failure cruise", "542 mph at 35,000 ft"],
  ["Post-failure cruise", "418 mph at 25,000 ft"],
  ["Jet A fuel weight", "≈6.7 lb/gal (3.04 kg/gal) — source S4"],
];

export const ATC_ASSUMPTIONS = [
  ["MA1", "Steady-state leak rate. Model the rest of either route with the plateaued Appendix E readings from 5 m 05 s onward, not the changing rate in the first five minutes."],
  ["MA2", "Pre-failure burn uses the standard rate over the time it took to reach the current position at the pre-failure cruising speed."],
  ["MA3", "For the cruise lookup, use the nearest Appendix C weight bracket at or below the computed current weight, at the current altitude."],
  ["MA4", "The position and the distance to OGG are this case's given scenario data for a fictional flight. The distance to SFO is computed from that position with the great-circle method and SFO's published coordinates (S1–S3)."],
];

export const ATC_CRUISE_ALT = ["25", "27", "29", "31", "33", "35", "37", "39", "41"];

export const ATC_CRUISE = [
  {
    weight: "60",
    rows: [
      ["%N1", "78.1", "79.4", "81.0", "82.7", "84.3", "85.6", "87.2", "89.9", "—"],
      ["MACH", ".639", ".660", ".690", ".725", ".755", ".773", ".785", ".794", "—"],
      ["KIAS", "265", "263", "265", "267", "267", "262", "254", "246", "—"],
      ["FF/ENG (kg/hr)", "1130", "1126", "1138", "1151", "1156", "1140", "1135", "1155", "—"],
    ],
  },
  {
    weight: "65",
    rows: [
      ["%N1", "—", "79.7", "81.3", "83.0", "84.6", "85.9", "87.1", "89.1", "93.4"],
      ["MACH", "—", ".658", ".687", ".721", ".752", ".771", ".783", ".793", ".793"],
      ["KIAS", "—", "274", "275", "277", "278", "273", "266", "257", "246"],
      ["FF/ENG (kg/hr)", "—", "1216", "1227", "1243", "1252", "1239", "1218", "1231", "1284"],
    ],
  },
];

export const ATC_SOURCES = [
  { id: "S1", text: "Kahului Airport (OGG) coordinates — Wikipedia airport infobox (accessed 2026-08-17).", href: "https://en.wikipedia.org/wiki/Kahului_Airport" },
  { id: "S2", text: "San Francisco International Airport (SFO) coordinates — Wikipedia airport infobox (accessed 2026-08-17).", href: "https://en.wikipedia.org/wiki/San_Francisco_International_Airport" },
  { id: "S3", text: "Great-circle (haversine) distance method — Movable Type Scripts (accessed 2026-08-17).", href: "https://www.movable-type.co.uk/scripts/latlong.html" },
  { id: "S4", text: "Jet A fuel density (≈6.7 lb/gal) — code7700.com (accessed 2026-08-17).", href: "https://code7700.com/fuel_density.htm" },
  { id: "S5", text: "Boeing 737-800 cruise performance range corroboration — Boeing Airport Planning (accessed 2026-08-17).", href: "https://www.boeing.com/content/dam/boeing/v2/airports/acaps/737NG_REV_C.pdf" },
  { id: "S6", text: "Real August 2015 Kilo, Ignacio, and Jimena storms — NASA Earth Observatory (accessed 2026-08-17).", href: "https://science.nasa.gov/earth/earth-observatory/trio-of-hurricanes-over-the-pacific-ocean-86512" },
];

export const ATC_GLOSSARY = [
  { label: "Distance", def: "How far apart two points or places are.", href: "https://www.khanacademy.org/math/cc-fifth-grade-math/imp-measurement-and-data-3" },
  { label: "Mean", def: "The average: add up every value in a data set, then divide by how many values there are.", href: "https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data/mean-median-basics/a/mean-median-and-mode-review" },
  { label: "Place Value", def: "The value a digit has because of its position.", href: "https://www.khanacademy.org/math/cc-fourth-grade-math/imp-place-value-and-rounding-2" },
  { label: "Rounding", def: "Replacing a number with a simpler nearby number at a chosen place value.", href: "https://www.khanacademy.org/math/ab-sixth-grade-math/ab-number/place-value-decimals/e/rounding-decimals" },
  { label: "Weight", def: "A measure of how heavy something is.", href: "https://www.khanacademy.org/math/cc-fifth-grade-math/imp-measurement-and-data-3" },
  { label: "Proportion", def: "A statement that two ratios are equal, used to find a missing amount.", href: "https://www.khanacademy.org/math/get-ready-for-6th-grade/x55793c7ff6b02d3d:get-ready-for-ratios-rates-and-percentages" },
  { label: "Unit", def: "A defined quantity used as a standard for measuring.", href: "https://www.khanacademy.org/math/cc-fifth-grade-math/imp-measurement-and-data-3" },
  { label: "Decimal", def: "A number written with place value to the right of a decimal point.", href: "https://www.khanacademy.org/math/arithmetic/arith-decimals" },
];

export const ATC_HOWTO = [
  { phrase: "How to convert an amount with compound units", term: "Unit" },
  { phrase: "How to convert an amount from one unit to another unit", term: "Unit" },
  { phrase: "How to convert between units of time", term: "Unit" },
  { phrase: "How to add and subtract time", term: "Unit" },
  { phrase: "How to multiply decimal numbers", term: "Decimal" },
  { phrase: "How to subtract decimal numbers", term: "Decimal" },
  { phrase: "How to subtract multi-digit numbers", term: "Place Value" },
  { phrase: "How to find the mean of a set of data", term: "Mean" },
  { phrase: "How to round a number to a specified place value", term: "Rounding" },
  { phrase: "How to compare two or more values", term: "" },
  { phrase: "How to find a missing amount in a proportion", term: "Proportion" },
];

export const ATC_RESEARCH = [
  "How single-engine flight affects a twin-engine jet's range, speed, and fuel economy.",
  "The relationship between Mach number, indicated airspeed, and altitude for a jet aircraft.",
];

export const ATC_FURTHER = [
  { label: "FAA Smart Skies", href: "https://www.faa.gov/education/programs/middle/smartskies", note: "Proportional reasoning for distance, rate, and time." },
  { label: "NASA LineUp with Math", href: "https://www.nasa.gov/directorates/armd/lineup-with-math/", note: "Air-traffic problem sets built on managing aircraft with math." },
  { label: "Wikipedia — ETOPS", href: "https://en.wikipedia.org/wiki/ETOPS", note: "How far a twin-engine jet may fly from a diversion airport." },
  { label: "NOAA — Hurricanes, Cyclones and Typhoons", href: "https://www.nesdis.noaa.gov/news/hurricanes-cyclones-and-typhoons-whats-name", note: "The same storm under different regional names." },
  { label: "NOAA Ocean Service — How Do Hurricanes Form?", href: "https://oceanservice.noaa.gov/facts/how-hurricanes-form.html", note: "How hurricanes form." },
];

export function atcDataText(): string {
  return [
    ...ATC_BACKGROUND,
    ...ATC_IMAGES.map((image) => image.caption),
    ...ATC_LEGS.flat(),
    "The SFO distance uses the great-circle method and sources S1–S3.",
    ...ATC_READINGS.map((row) => row.slice(0, 2).join(" ")),
    "Highlighted rows are the readings that have plateaued.",
    ...ATC_AIRCRAFT.flat(),
    ...ATC_ASSUMPTIONS.flat(),
    ...ATC_CRUISE.flatMap((block) => [block.weight, ...block.rows.flat()]),
    "These specific cell values could not be matched against a public Boeing 737-800 flight-manual excerpt. They are consistent with publicly reported ranges of roughly Mach .6–.8 and 220–320 KIAS. Source S5.",
    "Current wind report: headwind, west-southwest, 7.6 meters per second.",
    "Typhoon Ignacio has stalled northeast of Hawaii. Between the aircraft and SFO, weather is clear the whole way.",
    "The satellite photograph is a real August 2015 image of Kilo, Ignacio, and Jimena. This case's storm is fictional and differently dated. Source S6.",
    ...ATC_SOURCES.flatMap((source) => [source.id, source.text]),
    ...ATC_GLOSSARY.flatMap((term) => [term.label, term.def]),
    ...ATC_HOWTO.map((item) => item.phrase),
    ...ATC_RESEARCH,
    ...ATC_FURTHER.flatMap((item) => [item.label, item.note]),
  ].join("\n");
}

/** A data chapter is plain text until the pictures, lesson links, and source links are present. */
export function atcPresentationGaps(): string[] {
  const gaps: string[] = [];
  if (ATC_IMAGES.length < 5 || ATC_IMAGES.some((image) => !image.src.startsWith("/images/air-traffic-controller/"))) {
    gaps.push("the published pictures");
  }
  if (ATC_GLOSSARY.length < 8 || ATC_GLOSSARY.some((term) => !term.href.startsWith("https://"))) {
    gaps.push("term links");
  }
  if (ATC_SOURCES.length < 6 || ATC_SOURCES.some((source) => !source.href.startsWith("https://"))) {
    gaps.push("source links");
  }
  if (ATC_FURTHER.length < 5 || ATC_FURTHER.some((item) => !item.href.startsWith("https://"))) {
    gaps.push("further-reading links");
  }
  return gaps;
}

export function missingAtcFigures(text: string): string[] {
  return ATC_REQUIRED_FIGURES.filter((figure) => !text.includes(figure));
}
