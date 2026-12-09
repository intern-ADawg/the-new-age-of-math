export type GlossaryEntry = {
  label: string;
  def: string;
  href: string;
  kind: "math" | "story";
};

/** Math and story terms already defined in the published Driving Age case. */
export const GLOSSARY: Record<string, GlossaryEntry> = {
  "Scatter Plot": {
    label: "Scatter Plot",
    kind: "math",
    def: "A graph that plots pairs of numbers as points, used to look for a relationship between two variables.",
    href: "https://www.khanacademy.org/math/cc-eighth-grade-math/cc-8th-data/cc-8th-scatter-plots/e/constructing-scatter-plots",
  },
  "Line Of Best Fit": {
    label: "Line Of Best Fit",
    kind: "math",
    def: "A single straight line drawn through a scatter plot that best represents the overall trend of the data.",
    href: "https://www.khanacademy.org/math/cc-eighth-grade-math/cc-8th-data/cc-8th-line-of-best-fit/v/estimating-the-line-of-best-fit-exercise",
  },
  Slope: {
    label: "Slope",
    kind: "math",
    def: "How steep a line is — the vertical change (rise) divided by the horizontal change (run) between two points on it.",
    href: "https://www.khanacademy.org/math/algebra-basics/alg-basics-graphing-lines-and-slope/alg-basics-slope/v/introduction-to-slope",
  },
  Correlation: {
    label: "Correlation",
    kind: "math",
    def: "How closely two variables move together. A positive correlation means as one goes up, so does the other.",
    href: "https://www.khanacademy.org/math/probability/scatterplots-a1/creating-interpreting-scatterplots/e/correlation-coefficient-intuition",
  },
  "Y-Intercept": {
    label: "Y-Intercept",
    kind: "math",
    def: "The value of y when x = 0. In y = mx + b, it is b.",
    href: "https://www.mathsisfun.com/definitions/y-intercept.html",
  },
  "Slope-Intercept Form": {
    label: "Slope-Intercept Form",
    kind: "math",
    def: "A line written as y = mx + b, where m is the slope and b is the y-intercept.",
    href: "https://www.mathsisfun.com/geometry/slope.html",
  },
  "Bar Graph": {
    label: "Bar Graph",
    kind: "math",
    def: "A chart that uses rectangular bars to compare values across categories.",
    href: "https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-data-statistics",
  },
  Decimal: {
    label: "Decimal",
    kind: "math",
    def: "A number written with place value to the right of a decimal point, for example 0.6637.",
    href: "https://www.khanacademy.org/math/arithmetic/arith-decimals",
  },
  Unit: {
    label: "Unit",
    kind: "math",
    def: "A defined quantity — a mile, a year, a dollar — used as a standard for measuring.",
    href: "https://www.khanacademy.org/math/cc-fifth-grade-math/imp-measurement-and-data-3",
  },
  "House Bill": {
    label: "House Bill",
    kind: "story",
    def: "A proposed law introduced in a House of Representatives. HB 3320 has not taken effect; it is still up for a vote.",
    href: "https://www.usa.gov/how-laws-are-made",
  },
  Bipartisan: {
    label: "Bipartisan",
    kind: "story",
    def: "Supported by members of more than one political party. HB 3320 was introduced by legislators from both sides.",
    href: "https://www.congress.gov/help/legislative-glossary",
  },
  Constituents: {
    label: "Constituents",
    kind: "story",
    def: "The people who live in an elected official's district. The 240 people in Appendix D are Edmunds's own constituents, not a statewide sample.",
    href: "https://www.congress.gov/help/legislative-glossary",
  },
  Bloc: {
    label: "Bloc",
    kind: "story",
    def: "A group of legislators who tend to vote the same way. Edmunds is expected to sway several undecided rural members at once.",
    href: "https://www.congress.gov/help/legislative-glossary",
  },
  Gentlewoman: {
    label: "Gentlewoman",
    kind: "story",
    def: "The formal way the House addresses a female member on the floor. It is parliamentary courtesy, not a comment on manners.",
    href: "https://www.house.gov/the-house-explained",
  },
  "Family Auto Policy": {
    label: "Family Auto Policy",
    kind: "story",
    def: "The insurance contract a family holds on its cars. Adding a newly licensed 16-year-old to that policy is what raises the premium.",
    href: "https://www.investopedia.com/terms/i/insurance.asp",
  },
  "Ride-Shares": {
    label: "Ride-Shares",
    kind: "story",
    def: "App-based trips (Uber, Lyft) where a rider pays a driver. Urban teens often have this option; many rural teens do not.",
    href: "https://en.wikipedia.org/wiki/Ridesharing_company",
  },
  VMT: {
    label: "VMT",
    kind: "story",
    def: "Vehicle-miles traveled: how far vehicles are driven. Appendix C's 11,026 mi/year figure is average annual miles per car.",
    href: "https://afdc.energy.gov/data/10309",
  },
  "Graduated Driver License (GDL)": {
    label: "Graduated Driver License (GDL)",
    kind: "story",
    def: "A system that phases a new driver from a supervised permit to restricted driving to full privileges. Arizona's current law is a GDL system. HB 3320 would replace it with a single age cutoff.",
    href: "https://www.iihs.org/topics/teenagers#graduated-licensing",
  },
  Premium: {
    label: "Premium",
    kind: "story",
    def: "What a family pays, usually per year, to keep insurance active. The $4,050 figure is how much the annual premium rises after adding a 16-year-old — not a one-time fee, and not a two-year total.",
    href: "https://www.investopedia.com/terms/i/insurance-premium.asp",
  },
  "Class D License": {
    label: "Class D License",
    kind: "story",
    def: "The ordinary passenger-car license in Arizona. HB 3320 changes who may hold one. It does not change what the license allows once issued.",
    href: "https://en.wikipedia.org/wiki/Driver%27s_licenses_in_the_United_States",
  },
  "The House Floor": {
    label: "The House Floor",
    kind: "story",
    def: "The chamber where the House debates and votes. Being recognized means the Speaker has given you the floor.",
    href: "https://www.house.gov/the-house-explained",
  },
  Speaker: {
    label: "Speaker",
    kind: "story",
    def: "The member who presides, decides who speaks, and uses the gavel. The Speaker says the House recognizes the gentlewoman from Queen Creek.",
    href: "https://www.house.gov/leadership",
  },
  AYE: {
    label: "AYE",
    kind: "story",
    def: "A spoken yes. Voting AYE on HB 3320 means raising the driving age to 18. NAY means keeping the current law.",
    href: "https://www.house.gov/the-house-explained",
  },
  NAY: {
    label: "NAY",
    kind: "story",
    def: "A spoken no. Voting NAY on HB 3320 means keeping Arizona's current minimum of 15½.",
    href: "https://www.house.gov/the-house-explained",
  },
  Amendment: {
    label: "Amendment",
    kind: "story",
    def: "A formal proposed change to a bill, debated before the bill itself. The copies a clerk stacks are drafts of those changes.",
    href: "https://www.congress.gov/help/legislative-glossary",
  },
  "Instruction Permit": {
    label: "Instruction Permit",
    kind: "story",
    def: "Arizona's name for the first, supervised stage. A licensed adult 21 or older must be in the car. It is not independent driving.",
    href: "https://azdot.gov/mvd/services/driver-services/teen-drivers/permit-and-license-requirements",
  },
  Gavel: {
    label: "Gavel",
    kind: "story",
    def: "The Speaker's mallet, used to call the chamber to order or mark a vote.",
    href: "https://www.house.gov/the-house-explained",
  },
  Clerk: {
    label: "Clerk",
    kind: "story",
    def: "House staff, not an elected member. The clerk handles amendment copies and calls each member's name for the vote.",
    href: "https://www.house.gov/the-house-explained",
  },
  "Tally Board": {
    label: "Tally Board",
    kind: "story",
    def: "The electronic display that fills in each member's AYE or NAY as the vote comes in. It starts blank.",
    href: "https://www.house.gov/the-house-explained",
  },
  "Emergency Room": {
    label: "Emergency Room",
    kind: "story",
    def: "The hospital department that takes urgent injuries. Edmunds works nights there as a nurse — the story's ER.",
    href: "https://www.bannerhealth.com/services/emergency",
  },
};

export function glossaryEntry(id: string): GlossaryEntry | undefined {
  return GLOSSARY[id];
}
