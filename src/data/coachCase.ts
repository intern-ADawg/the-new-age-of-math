/**
 * Published figures for A Coach's Dilemma.
 * A rebuild may present them more clearly. It may not drop one.
 * Notebook results stay out of this file.
 */

export const COACH_REQUIRED_FIGURES = [
  "187",
  "471",
  "28",
  "73",
  "112.4",
  "94.7",
  "71.3",
  "10.4%",
  "24.7%",
  "0.15",
  "8.0",
  "117",
  "101",
  "115",
  "109",
  "124",
  "99",
  "May 4, 2015",
  "May 6, 2015",
  "May 8, 2015",
  "S1",
  "S2",
  "S3",
  "S4",
  "S5",
  "S6",
  "S7",
  "MA1",
  "MA2",
  "MA3",
  "MA4",
  "Conditional Probability",
  "How to divide decimal numbers",
] as const;

export function missingCoachFigures(text: string): string[] {
  return COACH_REQUIRED_FIGURES.filter((figure) => !text.includes(figure));
}

export const COACH_IMAGES = [
  {
    src: "/images/a-coachs-dilemma/jordan-free-throw.jpg",
    alt: "DeAndre Jordan, in a Clippers number 6 jersey, holding the ball at the free-throw line",
    caption:
      "DeAndre Jordan, No. 6, at the free-throw line in a Clippers jersey on March 10, 2013, against Detroit. This is not a photograph of the 2015 series. Photo: LWY, Flickr, via Wikimedia Commons, CC BY 2.0.",
    creditHref: "https://commons.wikimedia.org/wiki/File:DeAndre_Jordan_free_throw.jpg",
  },
  {
    src: "/images/a-coachs-dilemma/toyota-center.jpg",
    alt: "Toyota Center in downtown Houston",
    caption:
      "Toyota Center in Houston, the Rockets' home arena, photographed January 18, 2009. Games 1 and 2 of this series were played in Houston. This is not a photograph of those games. Photo: Atownballer, Wikimedia Commons, CC BY-SA 3.0.",
    creditHref: "https://commons.wikimedia.org/wiki/File:Houston_Toyota_Center_-.jpg",
  },
  {
    src: "/images/a-coachs-dilemma/staples-center.jpg",
    alt: "The inside of Staples Center during a Los Angeles Clippers game",
    caption:
      "Staples Center during a Clippers home game on November 13, 2013. Game 3 was in Los Angeles, and Game 4 on May 10, 2015 was set for Los Angeles. This is not a photograph of those games. Photo: Der-wuppertaler, Wikimedia Commons, CC BY-SA 3.0.",
    creditHref: "https://commons.wikimedia.org/wiki/File:USA_CA,_Los_Angeles,_Staples_Center_001.jpg",
  },
] as const;

export const COACH_SERIES = [
  ["Game 1", "May 4, 2015", "Clippers 117, Rockets 101"],
  ["Game 2", "May 6, 2015", "Rockets 115, Clippers 109"],
  ["Game 3", "May 8, 2015", "Clippers 124, Rockets 99"],
] as const;

export const COACH_FREE_THROWS = [
  ["2014–15 regular season", "187", "471", "S1"],
  ["2015 playoffs, Round 1 vs. San Antonio (7 games)", "28", "73", "S2"],
] as const;

export const COACH_OFFENSE = [
  ["Offensive rating, points per 100 possessions", "112.4", "S3"],
  ["Pace, possessions per 48 minutes", "94.7", "S3"],
] as const;

export const COACH_ASSUMPTIONS = [
  ["MA1", "Use the season free-throw rate as the make probability on both free throws.", "The student's D1 percent", "A simplifying convention. It does not include game-to-game variance, fatigue, or defensive intensity."],
  ["MA2", "Extra points from a live-ball rebound after a miss of the second free throw.", "10.4% rebound rate, valued at the Clippers' own points per possession", "A missed free throw is offensive-rebounded about 10.4% of the time league-wide, versus 24.7% of missed field goals in 2015–16 [S5]. The arithmetic is the student's."],
  ["MA3", "Transition points Houston gives up by fouling instead of forcing a live-ball stop.", "0.15 points per sequence", "Public analyses from this era put the gap near 0.15–0.3 points. This case uses the low end. No single 2014–15 primary source was found."],
  ["MA4", "How much the Clippers' points per 100 possessions rise when the primary center sits.", "+8.0 points per 100 possessions", "A disclosed assumption. No public on/off split for this matchup was found."],
] as const;

export const COACH_SOURCES = [
  {
    id: "S1",
    claim: "Jordan, 2014–15 free throws and two-point shooting",
    value: "187–471 free throws; 71.3% on twos; 4 three-point attempts, 1 make",
    source: "Basketball-Reference, DeAndre Jordan",
    date: "Accessed 2026-08-18",
    confidence: "High",
    href: "https://www.basketball-reference.com/players/j/jordade01.html",
  },
  {
    id: "S2",
    claim: "Jordan, 2015 playoffs, Round 1 vs. San Antonio",
    value: "28–73 free throws, 7 games",
    source: "Basketball-Reference, playoffs table",
    date: "Accessed 2026-08-18",
    confidence: "High",
    href: "https://www.basketball-reference.com/players/j/jordade01.html",
  },
  {
    id: "S3",
    claim: "Clippers offense, 2014–15",
    value: "Offensive rating 112.4, pace 94.7",
    source: "Basketball-Reference, team misc",
    date: "Accessed 2026-08-18",
    confidence: "High",
    href: "https://www.basketball-reference.com/teams/LAC/2015.html",
  },
  {
    id: "S4",
    claim: "NBA foul rules",
    value: "6 personal fouls disqualify a player. An intentional foul is two free throws, not a one-and-one.",
    source: "Wikipedia, Personal foul, cross-checked",
    date: "Accessed 2026-08-18",
    confidence: "High",
    href: "https://en.wikipedia.org/wiki/Personal_foul_(basketball)",
  },
  {
    id: "S5",
    claim: "Offensive rebound rate on a miss",
    value: "10.4% of missed free throws, 24.7% of missed field goals, 2015–16",
    source: "Fansided, 2016-01-06",
    date: "Accessed 2026-08-18",
    confidence: "Medium. One season later. Anchors MA2 only.",
    href: "https://fansided.com/2016/01/06/offensive-rebounds-and-three-pointers/",
  },
  {
    id: "S6",
    claim: "Series through Game 3",
    value: "See the Appendix A table",
    source: "ESPN game summaries, May 4, 6, and 8, 2015",
    date: "Accessed 2026-08-18",
    confidence: "High",
    href: "https://www.espn.com/nba/game/_/gameId/400793861/clippers-rockets",
    links: [
      { label: "Game 1, May 4, 2015", href: "https://www.espn.com/nba/game/_/gameId/400793861/clippers-rockets" },
      { label: "Game 2, May 6, 2015", href: "https://www.espn.com/nba/game/_/gameId/400793862" },
      { label: "Game 3, May 8, 2015", href: "https://www.espn.com/nba/game/_/gameId/400793863" },
    ],
  },
  {
    id: "S7",
    claim: "Hack-a-Jordan was a real strategy that season",
    value: "Contemporary reporting",
    source: "ESPN, Let the hacking begin, Kevin Arnovitz, 2015",
    date: "Accessed 2026-08-18",
    confidence: "High",
    href: "https://www.espn.com/nba/story/_/id/12954130/let-hacking-begin",
  },
] as const;

export const COACH_GLOSSARY = [
  { label: "Percent", def: "A ratio that compares a number to 100, literally per hundred.", href: "https://www.mathsisfun.com/percentage.html" },
  { label: "Decimal", def: "A number written with place value to the right of a decimal point, for example 0.34.", href: "https://www.mathsisfun.com/decimals.html" },
  { label: "Division", def: "Splitting a quantity into equal parts or groups.", href: "https://www.mathsisfun.com/numbers/division.html" },
  { label: "Dividing Decimals", def: "Long division extended past the decimal point, adding zeros to keep dividing.", href: "https://www.mathsisfun.com/long_division3.html" },
  { label: "Quotient", def: "The answer after dividing one value by another.", href: "https://www.mathsisfun.com/definitions/quotient.html" },
  { label: "Rounding", def: "Replacing a number with a simpler one that is close in value, to a stated place value.", href: "https://www.mathsisfun.com/rounding-numbers.html" },
  { label: "Bar Graph", def: "A chart that uses rectangular bars to compare values across categories.", href: "https://www.mathsisfun.com/data/bar-graphs.html" },
  { label: "Probability", def: "How likely something is to happen: ways it can happen divided by total outcomes.", href: "https://www.mathsisfun.com/data/probability.html" },
  { label: "Event", def: "One or more outcomes of a probability experiment.", href: "https://www.mathsisfun.com/data/probability.html" },
  { label: "Outcome", def: "A single possible result of a probability experiment.", href: "https://www.mathsisfun.com/data/probability.html" },
  { label: "Dependent Event", def: "An event whose probability changes because of what happened in an earlier event.", href: "https://www.mathsisfun.com/data/probability-events-independent.html" },
  { label: "Conditional Probability", def: "The probability of an event, given that another event has already happened.", href: "https://www.mathsisfun.com/data/probability-events-conditional.html" },
  { label: "Place Value", def: "The value a digit has because of its position in a number.", href: "https://www.mathsisfun.com/place-value.html" },
] as const;

export const COACH_STORY_TERMS = [
  { label: "Hack-a-Jordan", def: "The real nickname for intentionally fouling DeAndre Jordan away from the ball. It is a case of the older Hack-a-Shaq tactic.", href: "https://en.wikipedia.org/wiki/Hack-a-Shaq" },
  { label: "Offensive Rating", def: "Points scored per 100 possessions. Appendix B's 112.4 is the Clippers' 2014–15 mark. Turning that into points per possession is notebook work.", href: "https://www.nba.com/stats/help/glossary" },
  { label: "Pace", def: "How many possessions a team plays per 48 minutes. Appendix B's 94.7 is the Clippers' 2014–15 pace. It is context, not one of the challenge calculations.", href: "https://www.nba.com/stats/help/glossary" },
  { label: "One-and-One", def: "An NCAA free-throw rule where a non-shooting foul earns a second free throw only if the first is made. The NBA has no such rule. Jordan shoots both.", href: "https://en.wikipedia.org/wiki/Bonus_(basketball)" },
  { label: "Foul-Out", def: "The NBA rule that disqualifies a player for the rest of the game on the 6th personal foul in a 48-minute game.", href: "https://en.wikipedia.org/wiki/Personal_foul_(basketball)" },
  { label: "Transition", def: "Scoring quickly off a live ball before the defense is set. Appendix D's MA3 is the stated cost of giving that chance up.", href: "https://en.wikipedia.org/wiki/Fast_break" },
] as const;

export const COACH_HOWTO = [
  ["How to convert numbers to percents", "Percent"],
  ["How to divide decimal numbers", "Dividing Decimals"],
  ["How to round a number to a specified place value", "Rounding"],
  ["How to determine the probability of a compound event", "Probability"],
  ["How to determine the probability of conditional events", "Conditional Probability"],
  ["How to compare two or more values", "Bar Graph"],
] as const;

export function coachDataText(): string {
  return [
    ...COACH_IMAGES.map((image) => image.caption),
    ...COACH_SERIES.flat(),
    ...COACH_FREE_THROWS.flat(),
    ...COACH_OFFENSE.flat(),
    ...COACH_ASSUMPTIONS.flat(),
    ...COACH_SOURCES.flatMap((source) => [
      source.id,
      source.claim,
      source.value,
      source.source,
      source.date,
      source.confidence,
      ...("links" in source ? source.links.map((link) => link.label) : []),
    ]),
    ...COACH_GLOSSARY.flatMap((term) => [term.label, term.def]),
    ...COACH_STORY_TERMS.flatMap((term) => [term.label, term.def]),
    ...COACH_HOWTO.flat(),
    "Houston trails the series 2-1 entering Game 4.",
    "DeAndre Jordan attempted only 4 three-pointers all season, making 1, and made 71.3% of his two-point shots.",
    "A player fouls out on the 6th personal foul. An intentional foul sends him to the line for two free throws.",
    "The planning scene starts the fourth quarter with 4 personal fouls already.",
  ].join(" ");
}
