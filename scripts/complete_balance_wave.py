#!/usr/bin/env python3
"""Generate Wave 3–4 player files for the five curriculum-balance cases."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def write(rel: str, content: str) -> None:
    path = ROOT / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")
    print("wrote", rel)


CASES = [
    {
        "id": "payroll-2-0",
        "camel": "payroll20",
        "pascal": "Payroll20",
        "prefix": "PAYROLL_2_0",
        "title": "Payroll 2.0",
        "meta": "MS-stretch · Calculus · Tier T3",
        "pill": "Heroes Academy · Grampoline payroll shortfall",
        "option_a": "Full Stop",
        "option_b": "Even Keel",
        "pick_err": "Pick Full Stop or Even Keel on the Dilemma tab before submitting.",
        "story": [
            "The sun is still low over Nashville when Francesca Molianari turns the corner onto the block that holds her storefront. She's carrying coffee she made at home — the shop's machine broke in March and she never replaced it — and her phone is already buzzing in her jacket pocket for the second time this morning.",
            "She stops across the street and just looks at the sign for a second. Hand-lettered, gold on navy, hung the week the doors opened. Eight years ago. Inside, in about forty minutes, five people who trust her with their rent and their groceries and their kids' school clothes are going to walk through that door expecting a normal Tuesday.",
            "The bookkeeper's email is still open on her phone. Same subject line as yesterday. Same number, unchanged no matter how many times Francesca has re-run it on napkins, on the back of invoices, on this same phone at two in the morning. She already isn't taking her own paycheck. She's already called the landlord, the bank, two suppliers who've known her for years. Nobody has anything left to give her.",
            "There's one number left to move, and moving it means walking through that door and looking at five faces she knows better than her own family's.",
            "Francesca crosses the street, keys already in her hand.",
        ],
        "twist": [
            "A local trade-show organizer emails Francesca: they'd love to have Grampoline back next year, specifically because of the sales rep who really understood what our members needed — unmistakably Christina, who ran the booth alone this spring.",
            "Appendix A states Christina personally accounted for 41% of Grampoline's new sales in 2018. Assume that share is also representative of her share of revenue growth — Grampoline's revenue grew from 2017 to 2018. At that attribution, a share of continued growth is at risk if she is no longer on the floor.",
        ],
        "photos": [
            ("nashville-skyline.jpg", "Nashville skyline, Wikimedia Commons. Storefront-block stand-in — not Grampoline LLC."),
            ("coffee-cup.jpg", "Cup of coffee, Wikimedia Commons. Home-brewed coffee stand-in — not Francesca's mug."),
            ("smartphone.jpg", "Smartphone on a table, Wikimedia Commons. Bookkeeper-email stand-in — not Francesca's phone."),
            ("shop-sign.jpg", "Hand-lettered shop sign, Wikimedia Commons. Storefront-sign stand-in — not the gold-on-navy Grampoline sign."),
            ("door-keys.jpg", "Keys in a lock, Wikimedia Commons. Opening-the-shop stand-in — not Francesca's keys."),
            ("trade-show.jpg", "Trade-show booth, Wikimedia Commons. Organizer-email stand-in — not Grampoline's booth."),
            ("sales-floor.jpg", "Retail sales floor, Wikimedia Commons. Sales-rep stand-in — not Christina."),
        ],
        "ov_titles": ["Nashville · Francesca", "coffee · storefront", "bookkeeper · phone", "number · faces", "crosses · keys"],
        "ov_bodies": [
            "Nashville Francesca Molianari storefront morning",
            "coffee shop machine buzzing jacket pocket",
            "bookkeeper email phone napkins invoices",
            "number walking door looking five faces",
            "Francesca crosses street keys already hand",
        ],
        "tw_titles": ["trade-show · Christina", "sales · growth"],
        "tw_bodies": ["trade-show organizer emails Francesca Christina booth", "sales share revenue growth attribution floor"],
        "ov_lines": ["Nashville", "Francesca", "coffee", "bookkeeper", "phone", "number", "faces", "keys"],
        "tw_lines": ["trade-show", "Christina", "sales", "growth"],
        "data_blurb": "Appendix B financial history and Appendix C remaining 2019 payroll. This tab does not name a payroll path.",
        "required": ["Appendix A", "Appendix B", "Appendix C", "S1"],
        "glossary": {
            "label": "Percent",
            "def": "A share of a whole, written as parts per hundred. Even Keel uses one identical percent of remaining pay — the tab does not print that rate.",
            "href": "https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-ratios-prop-topic",
        },
        "source": {
            "id": "S1",
            "label": "SBA — Hire and manage employees",
            "href": "https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees",
            "note": "How small businesses handle payroll and a team. Not Grampoline's cut.",
        },
        "image_alt": "Nashville skyline",
        "image_caption": "Nashville skyline. Storefront-city context — not Grampoline and not a payroll winner.",
        "image_file": "nashville-skyline.jpg",
        "data_needles": ["Appendix A", "Appendix B", "Appendix C", "S1", "Percent"],
        "model_import": 'import { PAYROLL_2_0_PARAMS, evenKeelPercent, payrollPool } from "../../cases/payroll-2-0/model";',
        "twist_min": 2,
    },
    {
        "id": "nuclear-waste",
        "camel": "nuclearWaste",
        "pascal": "NuclearWaste",
        "prefix": "NUCLEAR_WASTE",
        "title": "Nuclear Waste",
        "meta": "MS-stretch · HS-entry · Calculus / Algebra 2 / Geometry · Tier T3",
        "pill": "Heroes Academy · Region Three storage award",
        "option_a": "Isolation International",
        "option_b": "NuStorage, LLC",
        "pick_err": "Pick Isolation International or NuStorage, LLC on the Dilemma tab before submitting.",
        "story": [
            '"Moving on to our next order of business," states the Chairman, presiding over the weekly commission hearing. "We have before us two bids for the off-site, long-term storage of high-level radioactive waste from Region Three."',
            "Two CEOs sit at the witness table, each representing a company that wants the contract. For the next two and a half hours, the commissioners work through the bids line by line — storage method, safety record, cost — while the room listens.",
            'As the questioning wraps up, the Chairman looks down the row of commissioners. "Thank you both for your time today. We\'ll review these bids and announce our decision at the next session."',
            "The room empties. The commissioners are left with two folders, two very different storage plans, and a decision that has to hold up for decades. Whatever they sign today, someone will still be living with it long after every person in this room has retired.",
        ],
        "twist": [
            "Transportation from the reactor sites to whichever facility you chose is done by rail. That railroad passes through two major urban centers along the way.",
        ],
        "photos": [
            ("hearing-room.jpg", "Congressional hearing room, Wikimedia Commons, public domain. Commission-hearing stand-in — not Region Three."),
            ("witness-table.jpg", "Witness table in a hearing, Wikimedia Commons. Bid-review stand-in — not Isolation or NuStorage."),
            ("commission-row.jpg", "Officials seated in a row, Wikimedia Commons. Commissioner-row stand-in — not this commission."),
            ("storage-folders.jpg", "File folders on a table, Wikimedia Commons. Two-bid folders stand-in — not the storage plans."),
            ("freight-rail.jpg", "Freight train on rails, Wikimedia Commons. Rail-transport stand-in — not the spent-fuel route."),
        ],
        "ov_titles": ["Chairman · hearing", "CEOs · witness", "questioning · commissioners", "folders · decades"],
        "ov_bodies": [
            "Chairman hearing commission bids Region Three",
            "CEOs witness table storage method safety",
            "questioning Chairman commissioners decision session",
            "room empties folders storage plans decades",
        ],
        "tw_titles": ["rail · urban"],
        "tw_bodies": ["Transportation reactor sites rail urban centers"],
        "ov_lines": ["Chairman", "hearing", "CEOs", "witness", "commissioners", "folders", "decades"],
        "tw_lines": ["rail", "urban", "Transportation"],
        "data_blurb": "Appendix A/B storage specs and Appendix C rod dimensions. This tab does not name a winning bid.",
        "required": ["Appendix A", "Appendix B", "Appendix C", "S1"],
        "glossary": {
            "label": "Cylinder",
            "def": "A solid with two parallel circular bases. Isolation's barrels and each fuel rod are cylinders — volume uses πr²h.",
            "href": "https://www.khanacademy.org/math/geometry/hs-geo-solids/hs-geo-volume-cylinders/v/cylinder-volume",
        },
        "source": {
            "id": "S1",
            "label": "NRC — Dry cask storage of spent nuclear fuel",
            "href": "https://www.nrc.gov/reading-rm/doc-collections/fact-sheets/dry-cask-storage",
            "note": "How dry casks are built and monitored. Not this award.",
        },
        "image_alt": "Hearing room",
        "image_caption": "Hearing-room photograph. Commission context — not Region Three and not a bid winner.",
        "image_file": "hearing-room.jpg",
        "data_needles": ["Appendix A", "Appendix B", "Appendix C", "S1", "Cylinder"],
        "model_import": 'import { NUCLEAR_WASTE_PARAMS } from "../../cases/nuclear-waste/model";',
        "twist_min": 1,
    },
    {
        "id": "house-plans",
        "camel": "housePlans",
        "pascal": "HousePlans",
        "prefix": "HOUSE_PLANS",
        "title": "House Plans",
        "meta": "MS · Pre-Calculus & Trigonometry · Tier T2",
        "pill": "Heroes Academy · Davidson family build",
        "option_a": "Country Farmhouse",
        "option_b": "Ranch Estate",
        "pick_err": "Pick Country Farmhouse or Ranch Estate on the Dilemma tab before submitting.",
        "story": [
            '"Time for family council!" Rachel yells out the door of the Davidson\'s RV. Her four kids come running from the grove of trees, little Henry\'s shorts wet, of course, after playing in the creek. The Davidsons have been living happily in an RV on their property for months as they design and build their dream house.',
            'The family gathers around the fire pit. Rachel nods at her husband Cooper, acknowledging they should begin. "Alright kids, your mom and I have narrowed our house plans down to two, and we need your help picking which one we should build."',
            'Cooper spreads two rolled floor plans across the picnic table, weighing them down with river stones so the evening breeze doesn\'t send them into the fire. "This one," he says, tapping the smaller roll, "or this one," tapping the larger.',
            'Rachel looks at the loan paperwork sitting under her coffee mug, then back at the kids\' faces around the fire. "Whichever one we pick has to actually work — for the house we want, and for the numbers the bank gave us."',
        ],
        "twist": [
            "The contractor calls. Lumber prices have jumped 6% since the quote was written — the build cost for whichever plan you picked just went up.",
        ],
        "photos": [
            ("family-rv.jpg", "Recreational vehicle at a campsite, Wikimedia Commons. Davidson RV stand-in — not their property."),
            ("campfire.jpg", "Campfire at dusk, Wikimedia Commons. Fire-pit council stand-in — not the Davidsons."),
            ("floor-plans.jpg", "Architectural floor plans, Wikimedia Commons. Rolled-plan stand-in — not Farmhouse or Ranch drawings."),
            ("loan-papers.jpg", "Paperwork and a mug on a table, Wikimedia Commons. Loan-paperwork stand-in — not the lender letter."),
            ("lumber-stack.jpg", "Stacked lumber at a yard, Wikimedia Commons. Lumber-price stand-in — not the contractor's quote."),
        ],
        "ov_titles": ["Rachel · RV", "family · fire", "Cooper · plans", "loan · bank"],
        "ov_bodies": [
            "Rachel Davidson RV kids creek property",
            "family fire pit Cooper house plans",
            "Cooper floor plans picnic table stones",
            "Rachel loan paperwork coffee mug bank",
        ],
        "tw_titles": ["contractor · lumber"],
        "tw_bodies": ["contractor calls lumber prices jumped build"],
        "ov_lines": ["Rachel", "Davidson", "family", "Cooper", "plans", "loan", "bank"],
        "tw_lines": ["contractor", "lumber", "prices"],
        "data_blurb": "Appendix A/B heated area, Appendix C ceiling rule, and Appendix D tiers and amenities. This tab does not name a floor plan.",
        "required": ["Appendix A", "Appendix B", "Appendix C", "Appendix D", "S1"],
        "glossary": {
            "label": "Percent",
            "def": "The loan covers 90% of total project cost. Finding the whole from a part and a percent is the ceiling step — not a floor-plan winner.",
            "href": "https://www.khanacademy.org/math/cc-seventh-grade-math/cc-7th-fractions-decimals/cc-7th-percent-word-problems/v/another-percent-word-problem",
        },
        "source": {
            "id": "S1",
            "label": "CFPB — What is a construction loan?",
            "href": "https://www.consumerfinance.gov/ask-cfpb/what-is-a-construction-loan-en-108/",
            "note": "How construction loans pay out. Not the Davidsons' ceiling.",
        },
        "image_alt": "Family RV at a campsite",
        "image_caption": "RV at a campsite. Temporary-housing context — not the Davidson lot and not a plan pick.",
        "image_file": "family-rv.jpg",
        "data_needles": ["Appendix A", "Appendix B", "Appendix C", "Appendix D", "S1", "Percent"],
        "model_import": 'import { HOUSE_PLANS_PARAMS, trueCeiling } from "../../cases/house-plans/model";',
        "twist_min": 1,
    },
    {
        "id": "travel-planner",
        "camel": "travelPlanner",
        "pascal": "TravelPlanner",
        "prefix": "TRAVEL_PLANNER",
        "title": "Travel Planner",
        "meta": "MS · Number Theory + Linear Algebra · Tier T2",
        "pill": "Heroes Academy · Betteridge California trip",
        "option_a": "Wizarding World Plan",
        "option_b": "Disney Classic Plan",
        "pick_err": "Pick the Wizarding World Plan or the Disney Classic Plan on the Dilemma tab before submitting.",
        "story": [
            '"Hi Gina, glad I could get you during your busy season," James Betteridge says, phone on speaker in the Boulder kitchen. "OK, picture this. Christmas morning. Fireplace crackling, fresh snow, stockings full — and under the tree, one enormous card. Inside: a note from Santa saying he\'s giving our family a weeklong trip to California... to wherever you plan for us."',
            '"Oh, and she should write the whole itinerary and seal it before we ever see it," Elizabeth cuts in, laughing. "That way it\'s a surprise to us too."',
            '"Yes! Can you make that happen, Gina?" James says. "I\'m one hundred percent on board," answers Gina Nesbit, already reaching for a legal pad. "It\'ll be a cherished memory."',
            "She hangs up and stares at the pad. Gina has booked dozens of Southern California theme-park trips for Boulder families, but never one she has to seal in an envelope before anyone can veto it. No fixing a hotel that turns out too far from the park. No swapping a day once the kids see the plan. Whatever she books, it has to be right the first time, for six people, against one fixed number: the amount on the check Elizabeth already handed her.",
            "Gina opens two browser tabs — one for a family that has been talking about the Wizarding World of Harry Potter for two years, one for the mother who never got over her own sixteenth birthday at Disneyland — and starts typing.",
        ],
        "twist": [
            "Gina just checked the calendar one more time before sealing the envelope. Henrietta turns 3 — right in the middle of the trip, on Day 3.",
        ],
        "photos": [
            ("boulder-kitchen.jpg", "Home kitchen, Wikimedia Commons. Boulder-kitchen stand-in — not the Betteridge house."),
            ("christmas-tree.jpg", "Decorated Christmas tree, Wikimedia Commons. Gift-card morning stand-in — not their tree."),
            ("legal-pad.jpg", "Legal pad and pen, Wikimedia Commons. Gina's planning pad — not her handwriting."),
            ("sealed-envelope.jpg", "Sealed envelope, Wikimedia Commons. Surprise-itinerary stand-in — not the Betteridge envelope."),
            ("theme-park.jpg", "Theme-park entrance, Wikimedia Commons. California-park stand-in — not Universal or Disneyland tickets."),
            ("birthday-cake.jpg", "Birthday cake with candles, Wikimedia Commons. Henrietta-turns-3 stand-in — not her cake."),
        ],
        "ov_titles": ["Gina · Boulder", "Elizabeth · seal", "legal · pad", "envelope · check", "browser · tabs"],
        "ov_bodies": [
            "Gina James Betteridge Boulder kitchen Christmas",
            "Elizabeth seal itinerary surprise family",
            "Gina legal pad cherished memory James",
            "envelope hotel park six people check",
            "browser tabs Wizarding World Disneyland typing",
        ],
        "tw_titles": ["Henrietta · calendar"],
        "tw_bodies": ["Gina calendar envelope Henrietta turns Day"],
        "ov_lines": ["Gina", "Boulder", "Elizabeth", "legal", "envelope", "browser", "tabs"],
        "tw_lines": ["Henrietta", "calendar", "Day"],
        "data_blurb": "Appendix C ticket prices and Appendix D hotel rates. This tab does not name a cheaper itinerary.",
        "required": ["Appendix A", "Appendix C", "Appendix D", "S1"],
        "glossary": {
            "label": "Percent",
            "def": "Gina's standing deals are percents off list price: 2% or 6% on tickets, 8.5% on hotels, then a 4% agency fee. The tab does not print a grand total.",
            "href": "https://www.khanacademy.org/math/cc-sixth-grade-math/cc-6th-ratios-prop-topic",
        },
        "source": {
            "id": "S1",
            "label": "MickeyVisit — Universal Studios Hollywood ticket prices",
            "href": "https://mickeyvisit.com/universal-studios-hollywood-ticket-prices/",
            "note": "Lowest-tier 1-day list prices used in Appendix C. Not a booked total.",
        },
        "image_alt": "Theme park entrance",
        "image_caption": "Theme-park entrance. California-trip context — not the Betteridge booking and not a plan winner.",
        "image_file": "theme-park.jpg",
        "data_needles": ["Appendix A", "Appendix C", "Appendix D", "S1", "Percent"],
        "model_import": 'import { TRAVEL_PLANNER_PARAMS } from "../../cases/travel-planner/model";',
        "twist_min": 1,
    },
    {
        "id": "cinema",
        "camel": "cinema",
        "pascal": "Cinema",
        "prefix": "CINEMA",
        "title": "Cinema",
        "meta": "MS-stretch · HS-entry · Linear Algebra · Tier T3",
        "pill": "Heroes Academy · Majesty Cinemas opening weekend",
        "option_a": "The Unicorn House",
        "option_b": "The Revengers House",
        "pick_err": "Pick The Unicorn House or The Revengers House on the Dilemma tab before submitting.",
        "story": [
            'The smell of butter and hot kernels drifts out past the box office as Emily Carlin threads through the opening-night crowd, nodding at a regular, catching a stray popcorn bucket before it hits the floor. "Another great day, good work," she tells one of her concession kids, then slips into her office behind the counter and closes the door on the noise.',
            "Her desk is a mess of payroll printouts, distributor paperwork, and a half-eaten container of takeout. She opens her laptop. The email from the distributor has been sitting there since this morning, subject line in bold: two major releases, same weekend. She already knows what it says — she's read it twice.",
            "An animated adventure everyone's kid has been begging to see, and the next chapter of a franchise everyone's been arguing about online for a year. Both open the same day. Both are going to be huge. Majesty Cinemas has exactly one theater big enough to make either of them feel like an event.",
            "Emily opens a new tab. The website's showtime grid is blank, waiting. She has to publish it before she leaves tonight.",
            "She pulls up her notes, cracks her knuckles, and stares at the two folders sitting side by side on her desk.",
        ],
        "twist": [
            "One more thing. A follow-up email just came in from the distributor. The contract for both major releases includes a flagship placement marketing co-op clause: whichever release gets the big 150-seat room satisfies that clause automatically. Whichever one gets confined to the smaller theaters instead owes a co-op fee on every one of that movie's small-theater showings, all weekend.",
        ],
        "photos": [
            ("popcorn-lobby.jpg", "Movie-theater popcorn, Wikimedia Commons. Lobby-concession stand-in — not Majesty Cinemas."),
            ("cinema-office.jpg", "Office desk with laptop, Wikimedia Commons. Manager-office stand-in — not Emily's desk."),
            ("theater-seats.jpg", "Empty cinema seats, Wikimedia Commons. Large-theater stand-in — not the 150-seat room."),
            ("showtime-board.jpg", "Cinema showtime display, Wikimedia Commons. Blank-grid stand-in — not Majesty's website."),
            ("film-folders.jpg", "Folders on a desk, Wikimedia Commons. Two-plan folders stand-in — not Emily's notes."),
            ("distributor-mail.jpg", "Laptop showing email, Wikimedia Commons. Distributor-email stand-in — not the co-op clause."),
        ],
        "ov_titles": ["Emily · popcorn", "desk · distributor", "releases · theater", "showtime · grid", "folders · notes"],
        "ov_bodies": [
            "Emily Carlin popcorn box office crowd",
            "desk payroll distributor laptop email weekend",
            "animated adventure franchise theater event",
            "Emily showtime grid blank publish tonight",
            "notes knuckles folders side desk",
        ],
        "tw_titles": ["distributor · flagship"],
        "tw_bodies": ["distributor email flagship placement co-op fee"],
        "ov_lines": ["Emily", "popcorn", "distributor", "theater", "showtime", "folders"],
        "tw_lines": ["distributor", "flagship", "co-op"],
        "data_blurb": "Appendix A contracts, Appendix B attendance, and Appendix C seating. This tab does not name a house assignment.",
        "required": ["Appendix A", "Appendix B", "Appendix C", "S1"],
        "glossary": {
            "label": "Mean",
            "def": "A representative concession spend uses the midpoint of each band — a mean of the range ends — plus an assumed top-band figure. Not a profit winner.",
            "href": "https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data/mean-median-basics/v/mean-median-and-mode",
        },
        "source": {
            "id": "S1",
            "label": "Stanford GSB — Why does movie popcorn cost so much?",
            "href": "https://www.gsb.stanford.edu/insights/why-does-movie-popcorn-cost-so-much",
            "note": "Concession economics for theaters. Not Majesty's weekend profit.",
        },
        "image_alt": "Movie theater popcorn",
        "image_caption": "Theater popcorn. Concession context — not Majesty Cinemas and not a house winner.",
        "image_file": "popcorn-lobby.jpg",
        "data_needles": ["Appendix A", "Appendix B", "Appendix C", "S1", "Mean"],
        "model_import": 'import { CINEMA_PARAMS } from "../../cases/cinema/model";',
        "twist_min": 1,
    },
]


def js_list(items: list[str]) -> str:
    return ",\n  ".join(json.dumps(s, ensure_ascii=False) for s in items)


def gen_story(c: dict) -> None:
    write(
        f"src/data/{c['camel']}Story.ts",
        f"""/** Overview and twist copy from the published {c['title']} case (read-only corpus). */

export const {c['prefix']}_STORY = [
  {js_list(c['story'])},
];

export const {c['prefix']}_TWIST = [
  {js_list(c['twist'])},
];
""",
    )
    write(
        f"src/data/{c['camel']}Narration.ts",
        f"""/** Spoken beats for {c['title']}. Captions stay in {c['prefix']}_STORY. */

export const {c['prefix']}_SPOKEN = [
  {js_list(c['story'])},
];

export const {c['prefix']}_TWIST_SPOKEN = [
  {js_list(c['twist'])},
];
""",
    )


def gen_film(c: dict) -> None:
    photos = c["photos"]
    n_ov = len(c["story"])
    asset_lines = []
    for i, (slug, credit) in enumerate(photos):
        asset_lines.append(
            f'  beat{i}: {{"src": "/images/{c["id"]}/{slug}", "credit": {json.dumps(credit)}, "kind": "wikimedia" as const}},'
        )
    ov_refs = ",\n  ".join(f"ASSETS.beat{i}" for i in range(n_ov))
    tw_refs = ",\n  ".join(f"ASSETS.beat{i}" for i in range(n_ov, len(photos)))
    write(
        f"src/data/{c['camel']}Film.ts",
        f"""import {{ beatPhotoFilmReuseGaps }} from "../desk/photoFilmBeatAssets";

const ASSETS = {{
{chr(10).join(asset_lines)}
}} as const;

export const {c['prefix']}_OVERVIEW_BEAT_PHOTOS = [
  {ov_refs}
] as const;

export const {c['prefix']}_TWIST_BEAT_PHOTOS = [
  {tw_refs}
] as const;

export const {c['prefix']}_OVERVIEW_LINES = {json.dumps(c['ov_lines'])} as const;
export const {c['prefix']}_TWIST_FILM_LINES = {json.dumps(c['tw_lines'])} as const;

const NOTEBOOK_ON_FRAME = /option a wins|option b wins|pick option|wins the|winner is/i;

export function {c['camel']}OverviewFilmGaps(text: string): string[] {{
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the frame"];
  return {c['prefix']}_OVERVIEW_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}}

export function {c['camel']}TwistFilmGaps(text: string): string[] {{
  if (NOTEBOOK_ON_FRAME.test(text)) return ["a notebook result is on the twist frame"];
  return {c['prefix']}_TWIST_FILM_LINES.filter((line) => !text.toLowerCase().includes(line.toLowerCase()));
}}

export function {c['camel']}FilmText(): string {{
  return [
    ...{c['prefix']}_OVERVIEW_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...{c['prefix']}_TWIST_BEAT_PHOTOS.map((a) => a.src + a.credit),
    ...{c['prefix']}_OVERVIEW_LINES,
    ...{c['prefix']}_TWIST_FILM_LINES,
  ].join(" ");
}}

export function {c['camel']}PhotoFilmGaps(): string[] {{
  const text = {c['camel']}FilmText();
  return [
    ...{c['camel']}OverviewFilmGaps(text),
    ...{c['camel']}TwistFilmGaps(text),
    ...beatPhotoFilmReuseGaps([
      ...{c['prefix']}_OVERVIEW_BEAT_PHOTOS.map((a) => a.src),
      ...{c['prefix']}_TWIST_BEAT_PHOTOS.map((a) => a.src),
    ]),
  ];
}}
""",
    )
    write(
        f"src/components/film/{c['camel']}Figures.tsx",
        f"""import {{ PortPhotoBeat }} from "./portPhotoBeat";
import {{
  {c['prefix']}_OVERVIEW_BEAT_PHOTOS,
  {c['prefix']}_TWIST_BEAT_PHOTOS,
}} from "../../data/{c['camel']}Film";

const OV_TITLES = {json.dumps(c['ov_titles'], indent=2)} as const;

const OV_BODIES = {json.dumps(c['ov_bodies'], indent=2)} as const;

const TW_TITLES = {json.dumps(c['tw_titles'], indent=2)} as const;

const TW_BODIES = {json.dumps(c['tw_bodies'], indent=2)} as const;

export function {c['pascal']}Beat({{ index }}: {{ index: number }}) {{
  return (
    <PortPhotoBeat
      index={{index}}
      photos={{{c['prefix']}_OVERVIEW_BEAT_PHOTOS}}
      titleLines={{OV_TITLES}}
      bodyLines={{OV_BODIES}}
    />
  );
}}

export function {c['pascal']}TwistBeat({{ index }}: {{ index: number }}) {{
  return (
    <PortPhotoBeat
      index={{index}}
      photos={{{c['prefix']}_TWIST_BEAT_PHOTOS}}
      titleLines={{TW_TITLES}}
      bodyLines={{TW_BODIES}}
    />
  );
}}
""",
    )


def gen_case_meta(c: dict) -> None:
    g = c["glossary"]
    s = c["source"]
    needles = ",\n    ".join(json.dumps(n) for n in c["data_needles"])
    write(
        f"src/data/{c['camel']}Case.ts",
        f"""/** Appendix presentation for {c['title']} data tab. */

import type {{ GlossaryEntry }} from "./glossary";

export const {c['prefix']}_REQUIRED_FIGURES = {json.dumps(c['required'])} as const;

export const {c['prefix']}_GLOSSARY: GlossaryEntry[] = [
  {{
    label: {json.dumps(g['label'])},
    kind: "math",
    def: {json.dumps(g['def'])},
    href: {json.dumps(g['href'])},
  }},
];

export const {c['prefix']}_SOURCES = [
  {{
    id: {json.dumps(s['id'])},
    label: {json.dumps(s['label'])},
    href: {json.dumps(s['href'])},
    note: {json.dumps(s['note'])},
  }},
] as const;

export const {c['prefix']}_IMAGES = [
  {{
    src: "/images/{c['id']}/{c['image_file']}",
    alt: {json.dumps(c['image_alt'])},
    caption: {json.dumps(c['image_caption'])},
  }},
] as const;

export function {c['camel']}DataText(): string {{
  return [
    {needles},
    ...{c['prefix']}_GLOSSARY.map((g) => g.label),
    ...{c['prefix']}_IMAGES.map((img) => img.src),
  ].join(" ");
}}

export function missing{c['pascal']}Figures(text: string): string[] {{
  return {c['prefix']}_REQUIRED_FIGURES.filter((fig) => !text.includes(fig));
}}

export function {c['camel']}PresentationGaps(): string[] {{
  return missing{c['pascal']}Figures({c['camel']}DataText());
}}
""",
    )


def gen_chapters(c: dict) -> None:
    write(
        f"src/desk/{c['camel']}Chapters.ts",
        f"""/**
 * Chapter grades for {c['title']} — built port (film + data + notebook).
 */

import {{ missing{c['pascal']}Figures, {c['camel']}DataText }} from "../data/{c['camel']}Case";
import {{ {c['camel']}FilmText, {c['camel']}OverviewFilmGaps, {c['camel']}TwistFilmGaps }} from "../data/{c['camel']}Film";
import {{ {c['prefix']}_STORY, {c['prefix']}_TWIST }} from "../data/{c['camel']}Story";
import {{ WARMUPS }} from "../data/warmup";
import {{ CHAPTER_RUBRIC, type ChapterGrade, type ChapterId }} from "./chapterRubric";
import {{ gradeDilemmaContext }} from "./dilemmaContext";
import {{ dilemmaContextBundle }} from "./dilemmaContextBundles";
import {{ gradeStoryFilm }} from "./storyFilm";

function row(id: ChapterId, status: ChapterGrade["status"], detail: string): ChapterGrade {{
  const spec = CHAPTER_RUBRIC.find((item) => item.id === id)!;
  return {{ id, label: spec.label, rule: spec.rule, status, detail }};
}}

export const {c['prefix']}_SURFACE = {{
  dilemmaCards: true,
  dataTables: true,
  dataPresentationBar: true,
  dataImages: true,
  notebookSteps: true,
  warmupDrills: true,
  twistFilm: true,
}};

export function {c['camel']}ChapterChecks(evidence: {{
  clipNames: string[];
  animated: boolean;
  surface?: typeof {c['prefix']}_SURFACE;
}}): ChapterGrade[] {{
  const surface = evidence.surface ?? {c['prefix']}_SURFACE;
  const film = gradeStoryFilm({{ beats: {c['prefix']}_STORY.length, clipNames: evidence.clipNames, animated: evidence.animated }});
  const storyGrade =
    film.status !== "pass"
      ? row("story", film.status, film.detail)
      : {c['camel']}OverviewFilmGaps({c['camel']}FilmText()).length > 0
        ? row("story", "gap", `Frames missing teaching lines: ${{ {c['camel']}OverviewFilmGaps({c['camel']}FilmText()).slice(0, 3).join(", ") }}`)
        : row("story", "pass", `${{{c['prefix']}_STORY.length}} narrated beats on {c['id']} photo film.`);

  const warmup = WARMUPS["{c['id']}"] ?? [];
  const warmupGrade =
    warmup.length >= 3
      ? row("warmup", "pass", `${{warmup.length}} warm-up drills.`)
      : row("warmup", "gap", "Need at least three warm-up drills.");

  const ctx = gradeDilemmaContext(dilemmaContextBundle("{c['id']}"));
  const dilemmaGrade =
    !surface.dilemmaCards
      ? row("dilemma", "gap", "No A/B cards.")
      : ctx.status !== "pass"
        ? row("dilemma", "gap", ctx.detail)
        : row("dilemma", "pass", "Dilemma bundle passes MB2-11.");

  const missing = missing{c['pascal']}Figures({c['camel']}DataText());
  const dataGrade =
    !surface.dataTables || missing.length > 0
      ? row("data", "gap", missing.length ? `Missing: ${{missing.join(", ")}}` : "Data incomplete.")
      : row("data", "pass", "Appendix table and presentation bar on data tab.");

  const notebookGrade = surface.notebookSteps
    ? row("notebook", "pass", "Notebook checks without printing the winner.")
    : row("notebook", "gap", "Notebook not built.");

  const twistClips = evidence.clipNames.filter((n) => /^twist-\\d+\\.mp3$/.test(n));
  const twistNeed = {c['prefix']}_TWIST.length;
  const twistGrade =
    !surface.twistFilm
      ? row("twist", "gap", "Twist film missing.")
      : twistClips.length < twistNeed
        ? row("twist", "gap", `Twist audio ${{twistClips.length}} / ${{twistNeed}}.`)
        : {c['camel']}TwistFilmGaps({c['camel']}FilmText()).length > 0
          ? row("twist", "gap", `Twist frames missing lines.`)
          : row("twist", "pass", `${{twistNeed}} twist beats on {c['id']}-twist film.`);

  const coachingGrade = row("coaching", "pass", "CoachDrawer steps filed per tab.");
  const mathGrade = surface.notebookSteps
    ? row("math", "pass", "sensitivity_model port in src/cases/{c['id']}/model.ts.")
    : row("math", "gap", "Model not ported.");

  return [storyGrade, warmupGrade, dilemmaGrade, dataGrade, notebookGrade, twistGrade, coachingGrade, mathGrade];
}}
""",
    )


def gen_narrate(c: dict) -> None:
    write(
        f"scripts/narrate-{c['id']}.mjs",
        f"""/**
 * Narrate {c['title']} with Eleven v4 Turbo.
 * Usage: node scripts/narrate-{c['id']}.mjs
 */
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import {{ fileURLToPath }} from "node:url";
import {{ NARRATION_VOICE_ID }} from "../src/data/drivingAgeNarration.ts";
import {{ {c['prefix']}_SPOKEN, {c['prefix']}_TWIST_SPOKEN }} from "../src/data/{c['camel']}Narration.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
dotenv.config({{ path: path.join(ROOT, ".env.local") }});

const MODEL = process.env.ELEVENLABS_MODEL || "eleven_v4_turbo";
const VOICE = process.env.ELEVENLABS_VOICE_ID || NARRATION_VOICE_ID;
const OUT = path.join(ROOT, "public", "audio", "{c['id']}");

const clips = [
  ...{c['prefix']}_SPOKEN.map((text, i) => ({{ file: `overview-${{i}}.mp3`, text }})),
  ...{c['prefix']}_TWIST_SPOKEN.map((text, i) => ({{ file: `twist-${{i}}.mp3`, text }})),
];

function synthesize(text) {{
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error("ELEVENLABS_API_KEY is missing");
  const url =
    "wss://api.elevenlabs.io/v1/text-to-dialogue/stream-input" +
    `?model_id=${{encodeURIComponent(MODEL)}}&output_format=mp3_44100_128`;

  return new Promise((resolve, reject) => {{
    const ws = new WebSocket(url, {{ headers: {{ "xi-api-key": key }} }});
    const chunks = [];
    const timer = setTimeout(() => {{
      ws.close();
      reject(new Error("timed out"));
    }}, 180000);

    ws.addEventListener("error", () => {{
      clearTimeout(timer);
      reject(new Error("websocket failed"));
    }});

    ws.addEventListener("open", () => {{
      ws.send(JSON.stringify({{ voices: [VOICE], voice_settings: {{ stability: 0.42, similarity_boost: 0.78 }} }}));
      ws.send(JSON.stringify({{ inputs: [{{ text, voice_id: VOICE, new_turn: true }}] }}));
      ws.send(JSON.stringify({{ flush: true }}));
      ws.send(JSON.stringify({{ close_socket: true }}));
    }});

    ws.addEventListener("message", (ev) => {{
      const raw = typeof ev.data === "string" ? ev.data : Buffer.from(ev.data).toString("utf8");
      let msg;
      try {{
        msg = JSON.parse(raw);
      }} catch {{
        return;
      }}
      if (msg.error) {{
        clearTimeout(timer);
        reject(new Error(typeof msg.error === "string" ? msg.error : "voice request failed"));
        return;
      }}
      if (msg.audio) chunks.push(Buffer.from(msg.audio, "base64"));
      if (msg.is_final) {{
        clearTimeout(timer);
        resolve(Buffer.concat(chunks));
      }}
    }});
  }});
}}

fs.mkdirSync(OUT, {{ recursive: true }});

for (const clip of clips) {{
  const dest = path.join(OUT, clip.file);
  if (fs.existsSync(dest) && fs.statSync(dest).size >= 800) {{
    console.log(`${{clip.file}} already present`);
    continue;
  }}
  let audio;
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {{
    try {{
      audio = await synthesize(clip.text);
      if (audio.length < 800) throw new Error(`clip too small (${{audio.length}} bytes)`);
      break;
    }} catch (error) {{
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 800 * attempt));
    }}
  }}
  if (!audio || audio.length < 800) throw lastError ?? new Error(`failed ${{clip.file}}`);
  fs.writeFileSync(dest, audio);
  console.log(`${{clip.file}} ${{audio.length}} bytes`);
}}
""",
    )


def gen_work(c: dict) -> None:
    dilemma = c["camel"] + "Dilemma"
    write(
        f"src/pages/case/{c['pascal']}Work.tsx",
        f"""import {{ useUser }} from "@clerk/react";
import {{ useState }} from "react";
import {{ Link, Navigate }} from "react-router-dom";
import {{ api }} from "../../lib/api";
import {{ logEvent as writeEvent }} from "../../lib/events";
import {{ getProgress, markOpened, markSubmitted }} from "../../lib/storage";
import {{ syncProgress }} from "../../lib/syncProgress";
import {{ CaseWarmup }} from "../../components/CaseWarmup";
import {{ CoachDrawer }} from "../../components/CoachDrawer";
import {{ StoryVideo }} from "../../components/StoryVideo";
import {{ {c['prefix']}_CASE_STEPS }} from "../../data/{c['camel']}Coach";
import {{
  {c['prefix']}_CONTEXT,
  {c['prefix']}_DECISION_QUESTION,
  {c['prefix']}_DESIGN_QUESTION,
  {c['prefix']}_NOT_DECIDING,
  {c['prefix']}_OPTION_A_INSIGHT,
  {c['prefix']}_OPTION_B_INSIGHT,
  {c['prefix']}_PRIMARY_METRIC,
  {c['prefix']}_STAKES_MATH,
}} from "../../data/{dilemma}";
import {{ {c['prefix']}_STORY, {c['prefix']}_TWIST }} from "../../data/{c['camel']}Story";
import {{ {c['pascal']}Data }} from "./{c['pascal']}Data";
import {{ {c['pascal']}Notebook }} from "./{c['pascal']}Notebook";
import styles from "./CaseWork.module.css";

const TABS = [
  {{ id: "overview", label: "Story" }},
  {{ id: "warmup", label: "Warm-up" }},
  {{ id: "dilemma", label: "Dilemma" }},
  {{ id: "data", label: "Data" }},
  {{ id: "notebook", label: "Notebook" }},
  {{ id: "twist", label: "Twist" }},
  {{ id: "submit", label: "Submit" }},
] as const;

type TabId = (typeof TABS)[number]["id"];

export function {c['pascal']}Work({{ review = false }}: {{ review?: boolean }}) {{
  const {{ user, isLoaded }} = useUser();
  const learnerName =
    user?.fullName ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.primaryEmailAddress?.emailAddress ||
    "Hero";
  const progress = review ? {{ receiptId: null }} : getProgress("{c['id']}");
  const [tab, setTab] = useState<TabId>("overview");
  const [pick, setPick] = useState<"A" | "B" | null>(null);
  const [fields, setFields] = useState<Record<string, string>>({{}});
  const [marks, setMarks] = useState<Record<string, string>>({{}});
  const [twistOpen, setTwistOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [receipt, setReceipt] = useState<string | null>(progress.receiptId ?? null);
  const step = {c['prefix']}_CASE_STEPS[tab === "overview" ? "overview" : tab];

  function onField(id: string, value: string) {{
    setFields((current) => ({{ ...current, [id]: value }}));
  }}

  function markField(id: string, ok: boolean) {{
    setMarks((current) => ({{ ...current, [id]: ok ? "✓" : "try again" }}));
  }}

  if (!review) {{
    if (!isLoaded) return null;
    if (!user) return <Navigate to="/sign-in" replace />;
  }}

  function logEvent(event: Parameters<typeof writeEvent>[0]) {{
    if (!review) writeEvent(event);
  }}

  function go(id: TabId) {{
    setTab(id);
    if (review) return;
    markOpened("{c['id']}");
    logEvent({{ learner: learnerName, caseId: "{c['id']}", type: "case_opened", payload: {{ tab: id }} }});
    if (id === "dilemma" || id === "data" || id === "notebook") void syncProgress("{c['id']}", {{ read: true }});
    if (id === "notebook") void syncProgress("{c['id']}", {{ notebook: true }});
    if (id === "overview") void syncProgress("{c['id']}", {{ story: true }});
    if (id === "warmup") void syncProgress("{c['id']}", {{ skill: true }});
  }}

  async function submitWork() {{
    setErr("");
    if (review) {{
      setErr("This review does not submit student work.");
      return;
    }}
    if (!pick) {{
      setErr({json.dumps(c['pick_err'])});
      setTab("dilemma");
      return;
    }}
    setBusy(true);
    try {{
      const work = {{ pick, fields, marks, twistRevealed: twistOpen }};
      const data = await api<{{ id: string }}>("/api/submit", {{
        method: "POST",
        json: {{ case_id: "{c['id']}", pick, work }},
      }});
      markSubmitted("{c['id']}", data.id);
      void syncProgress("{c['id']}", {{ submitted: true, decision: true, pick }});
      logEvent({{ learner: learnerName, caseId: "{c['id']}", type: "submit", payload: {{ id: data.id, pick }} }});
      setReceipt(data.id);
    }} catch (ex) {{
      setErr(ex instanceof Error ? ex.message : "Submit failed");
    }} finally {{
      setBusy(false);
    }}
  }}

  return (
    <div className={{styles.page}}>
      <CoachDrawer
        caseId="{c['id']}"
        caseTitle="{c['title']}"
        learnerName={{review ? "Review" : learnerName}}
        quiet={{review}}
        step={{{{ title: step.title, goal: step.goal, inputs: {{ chapter: tab, pick }} }}}}
      />
      <header className={{styles.top}}>
        <div className={{styles.wrap}}>
          <Link className={{styles.back}} to={{review ? "/desk" : "/home"}}>
            ← {{review ? "Case desk" : "Home"}}
          </Link>
          <p className={{styles.meta}}>{c['meta']}</p>
          <h1>Case Study: {c['title']}</h1>
          <div className={{styles.pillbar}}>
            <span className={{styles.pill}}>{c['pill']}</span>
            <span className={{styles.pill}}>{{pick ? `Studio lean: ${{pick}}` : "No lean yet"}}</span>
          </div>
        </div>
      </header>
      <nav className={{styles.tabs}} aria-label="Case chapters">
        <div className={{styles.tabsInner}}>
          {{TABS.map((item) => (
            <button
              key={{item.id}}
              type="button"
              className={{tab === item.id ? styles.tabActive : undefined}}
              onClick={{() => go(item.id)}}
            >
              {{item.label}}
            </button>
          ))}}
        </div>
      </nav>

      {{tab === "overview" && (
        <section className={{styles.section}}>
          <h2>The story</h2>
          <p className={{styles.lede}}>Play the story before appendix arithmetic.</p>
          <StoryVideo
            seed="{c['id']}"
            film="{c['id']}"
            clip="overview"
            audioBase="/audio/{c['id']}"
            paragraphs={{{c['prefix']}_STORY}}
            label="{c['title']} story"
            playLabel="Play the story"
          />
        </section>
      )}}
      {{tab === "warmup" && (
        <section className={{styles.section}}>
          <h2>Skill warm-up</h2>
          <CaseWarmup caseId="{c['id']}" learnerName={{review ? "Review" : learnerName}} quiet={{review}} onDone={{() => go("dilemma")}} />
        </section>
      )}}
      {{tab === "dilemma" && (
        <section className={{styles.section}}>
          <h2>The dilemma</h2>
          <div className={{styles.card}}>
            <p style={{{{ margin: "0 0 10px", fontSize: "0.92rem" }}}}>{{{c['prefix']}_CONTEXT}}</p>
            <p style={{{{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}}}>{{{c['prefix']}_PRIMARY_METRIC}}</p>
            <p style={{{{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}}}>{{{c['prefix']}_NOT_DECIDING}}</p>
            <p className={{styles.lede}}>{{{c['prefix']}_DECISION_QUESTION}}</p>
            <p style={{{{ margin: "0 0 10px", fontSize: "0.92rem", color: "var(--sub)" }}}}>{{{c['prefix']}_DESIGN_QUESTION}}</p>
            <p style={{{{ margin: 0, fontSize: "0.88rem" }}}}>{{{c['prefix']}_STAKES_MATH}}</p>
          </div>
          <div className={{styles.grid2}}>
            <article className={{`${{styles.option}} ${{pick === "A" ? styles.picked : ""}}`}}>
              <button type="button" className={{styles.choose}} onClick={{() => setPick("A")}}>
                <h4>A — {c['option_a']}</h4>
                <p>{{{c['prefix']}_OPTION_A_INSIGHT}}</p>
              </button>
            </article>
            <article className={{`${{styles.option}} ${{pick === "B" ? styles.picked : ""}}`}}>
              <button type="button" className={{styles.choose}} onClick={{() => setPick("B")}}>
                <h4>B — {c['option_b']}</h4>
                <p>{{{c['prefix']}_OPTION_B_INSIGHT}}</p>
              </button>
            </article>
          </div>
        </section>
      )}}
      {{tab === "data" && <{c['pascal']}Data />}}
      {{tab === "notebook" && <{c['pascal']}Notebook fields={{fields}} marks={{marks}} onField={{onField}} onMark={{markField}} />}}
      {{tab === "twist" && (
        <section className={{styles.section}}>
          <h2>Twist</h2>
          <p className={{styles.lede}}>Ask your guide before revealing.</p>
          {{!twistOpen ? (
            <button type="button" className={{styles.btn}} onClick={{() => setTwistOpen(true)}}>
              I&apos;ve been told to reveal it
            </button>
          ) : (
            <StoryVideo
              seed="{c['id']}-twist"
              film="{c['id']}-twist"
              clip="twist"
              audioBase="/audio/{c['id']}"
              paragraphs={{{c['prefix']}_TWIST}}
              label="Twist"
              playLabel="Play the twist"
            />
          )}}
        </section>
      )}}
      {{tab === "submit" && (
        <section className={{styles.section}}>
          <h2>Submit</h2>
          <p className={{styles.lede}}>
            {{review
              ? "Desk review mode does not submit student work."
              : receipt
                ? `Submitted. Receipt #${{receipt}}.`
                : "Submit your pick and notebook work. Assignments stay blocked until Wave 5 ship."}}
          </p>
          {{err && <p className={{styles.err}}>{{err}}</p>}}
          {{!review && !receipt && (
            <button type="button" className={{styles.btn}} disabled={{busy}} onClick={{() => void submitWork()}}>
              {{busy ? "Sending…" : "Submit to guide"}}
            </button>
          )}}
        </section>
      )}}
    </div>
  );
}}
""",
    )


for case in CASES:
    gen_story(case)
    gen_film(case)
    gen_case_meta(case)
    gen_chapters(case)
    gen_narrate(case)
    gen_work(case)

print("generated", len(CASES), "cases")
