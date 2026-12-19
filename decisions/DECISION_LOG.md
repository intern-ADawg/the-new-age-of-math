# Decision log (append-only)

Surrogate run 2026-11-25. Principal: Manan Atit. Question: how the Math Builder pipeline should show up in this app. Tier: Full, because it is material architecture (a second writer, a student player, and a class record). Raters R1a, R1b, and R1c, each a fresh context, model grok-4.7, from one evidence pack. No FMP calls. Claude, GPT, and Gemini rater calls failed on plan limits and were re-run on Grok. No secrets stored.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-25) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-011 | Where case design, judging, and the guide room live | Full; material architecture | modified C / C / modified C. R1a and R1c red_flag yes. Materiality material / moderate / material | Material: attention item. Not decided | Recommend a Case Desk that writes drafts into the existing case folder, shows stored gate results without stating a check count, and invalidates a check on later edit. Player consumes a published packet. Guide room waits on one progress store. | A re-encodes disputed checks. B does not let the principal design here. Unmodified C would add a second writer and a second progress store. | Pack: PIPELINE.md, SPEC.md, case-readiness SKILL.md T1-01–T1-23, pipeline_status.json driving-age, admin_core.py, server/db.js, cases.ts, the-hundredth case.json. Probe count 6 vs 7 not re-counted. | Do not build. If built later, stop using the desk and keep the case folders. | pending principal |

## Surrogate run 2026-11-26

Principal words: build the case desk; UAT hook, choice, numbers, check, and publish alone and end to end; then Driving Age as the final deck; then a tool that reads Math Builder and prioritizes; then one case at a time, then batches. Asked what that plan is missing. Tier: Full, because the save location can rewrite the case library. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No FMP calls. Math Builder STATE.md and readmodel were not written. No secrets stored.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-26) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-012 | Where the desk saves, and whether Driving Age is rewritten | Full; material; changes the case library if guessed wrong | B / B / modified B (drafts stay here; Driving Age is not written back). R1c red_flag yes. All three material | Material: attention item | Recommend B. Do not build until the principal picks. | A or C adds a second writer and can invalidate recorded checks. B keeps drafts in this app and copies a packet in later. | Pack 1, 2, 4, 5, 6, 8. cases_index 185 (175 published, 10 legacy); 176 interactive HTML; 9 without. pipeline_status 2026-11-24 promotion 181 is a different list. | Delete this app's drafts. The corpus is untouched if B is followed. | pending principal |
| D-013 | What the later prioritizer sorts on | Full batch; item itself moderate | A / A / A. Materiality material / moderate / moderate. No red flag | Moderate, unanimous, no red flag: decide | Sort published or legacy cases that have an interactive page and are not yet in this app. Driving Age stays the proof deck. Skip the 9 with no page until a person asks. | That is the set this app can assign and play. A skill-gap sort and an oldest-date sort are not supported by the pack. | Pack 1, 2, 4, 5, 6 | Change the sort in the tool before the first copy. | decided |
| D-014 | Whether this cycle includes the guide room | Full batch; two raters material | B / B / B. Materiality material / material / moderate. R1c red_flag yes (README says localStorage; Neon holds the live records) | Material: attention item | Recommend leaving the guide room out of this cycle. | The named cycle is the desk, five UAT paths, and the Driving Age proof. There is no class and no guide role. | Pack 1, 6 | Add the guide room in a later cycle. | pending principal |

## Principal decisions 2026-11-26

The principal answered the two open items and named the app. These rows record that answer. The earlier rows are unchanged.

| ID | Question | Tier / reason | Votes | Bar applied | Action | Rationale | Sources | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-015 | Principal's pick on D-012, and the name | Principal decision | Principal: B. Name: Math Builder 2.0 | Principal | Drafts stay in this app. Driving Age is loaded read-only. A later copy does not rewrite the library. The desk is titled Math Builder 2.0. | Their words: "this will be the MathBuilder2.0" and option B. | Principal message 2026-11-26 | Stop using the desk. The library was not written. | decided by principal |
| D-016 | Principal's pick on D-014 | Principal decision | Principal: B | Principal | This cycle is the desk, the five tests, and Driving Age. The guide view is next, after the cases. | Their words: "let's get the cases done.. than we will do guide vide next" and option B. | Principal message 2026-11-26 | Add the guide view in a later cycle. | decided by principal |

## Surrogate run 2026-11-26, desk workflow

Principal asked to rebuild the case desk so a person can see the Tier 1 gaps, their severity, the recorded fix, where the case is, and what a batch of 10 looks like. Tier: Standard. The chosen work stays in this app. Writing the library was option C and was rejected. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No FMP calls. No secrets stored. Math Builder files were read and not written.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-26) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-017 | What shape the desk should take | Standard; reversible UI in this app. Raters marked it material because a wrong pick would write the library or invent a fix. | modified B / B / modified B. R1a and R1c red_flag yes. Materiality material / material / material | Shared modification. Library write rejected by all three. | Queue plus one case page. Lead with where the case is, the open big item, then each named finding with the report's own wording. Do not apply a fix. Show both check totals, 24 and 33, and do not pick one. | A only names the gaps on the old form. C writes the case folder. The red flags are constraints the page follows: T1-10 has no fix to apply, and the two totals stay visible. | QA_REPORT.md 2026-09-18; pipeline_status.json generated 2026-11-24; case.json qa.tier2 2026-09-18; process sheet 26 Nov 2026 | Delete the queue page. The library was not written. | decided |
| D-018 | What a batch of 10 is this cycle | Standard; a read of the index, not a copy | modified B / modified B / modified B. R1a and R1c red_flag yes. Materiality material / material / moderate | Shared modification. No file copy. Verified only if a classroom run is filed. | In-app drafts, plus a read-only snapshot of 10 library cases: id, title, blocker count, gap count, verified. First 10 by id among published or legacy cases with an interactive page, excluding Driving Age. 175 matched. Named gaps are not on those rows. | A cannot show a batch until ten drafts exist. C copies cases. The red flags are met by not treating a tier label as verified and by not copying files. Alphabetical order is not a priority ranking. | Same pack. cases_index.json statuses 175 published and 10 legacy. Interactive pages counted from case folders on 26 Nov 2026: 175 eligible after dropping Driving Age. | Delete src/desk/libraryBatch.ts. No case was copied. | decided |

## Surrogate run 2026-11-26, side-by-side review

Principal asked to review the live case beside the assessment, then click a button, and asked whether Tier 2 includes a usability pass on the story, the warm-up, the coach, and the data. Tier: Standard. The work stays in this app. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No FMP calls. No secrets stored. Math Builder files were read and not written. The principal then said to build it.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-26) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-019 | How a person reviews a case next to its assessment | Standard; reversible UI. Raters marked it material because a second mount can write student progress or the library. | B / B / modified B. R1c red_flag yes. Materiality moderate / material / material. Confidence 4 / 4 / 4 | Principal ordered the build. Shared shape: live case beside the marks, local button only, no library write. | Driving Age opens as two panes. The left pane is the student case in review mode and does not write progress or submit work. The student route stays /case/driving-age. The right pane is the ladder, the named gaps, and the human marks. | All three wanted the live case beside the assessment and a button that stays in this app. The red flag is met by review mode: no progress write, no submit, no library write. | case-readiness SKILL.md P1–P7; DrivingAgeWork progress writes; CaseDesk publish gate | Remove the split from CaseDesk. The student route is unchanged. | built |
| D-020 | Whether story, warm-up, coach, and data presentation are Tier 2 | Standard; a label can be mistaken for a probe | modified B / B / B. R1a and R1c red_flag yes. Materiality moderate / material / material | Principal ordered the human marks. Not reviewed does not count. Marks are not probes. | Four marks: story, warm-up, coach, data. Each is Pass, Not yet, or Not reviewed. Record my review stays off until every mark is Pass or Not yet. The label says the marks are not a Tier 2 probe and not a library confirm. Stored probes are not changed. | There is no Tier 2B. P1–P6 grade the math and the sources. P7 grades unexplained terms and missing example visuals. None of them grades story quality, warm-up relevance, coach quality, or data layout. | case-readiness SKILL.md, Tier 2 probes P1–P7, as read 26 Nov 2026 | Delete desk-reviews and the human-review form. Stored probes are unchanged. | built |

## Surrogate run 2026-11-26, review answers

Principal said the review feels like yes or no, with some questions, and asked for a perspective on those questions. Tier: Standard. The form stays in this app. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7, two rounds. No FMP calls. No secrets stored. Math Builder files were not written.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-26) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-021 | How a person answers the four review questions, and whether the desk shows a perspective | Standard; a local form. Round 2 marked it material because it changes what a saved review means. | Round 1: B / B / modified B. R1c red_flag yes. Moderate / moderate / material. Round 2: B / B / modified B. R1c red_flag yes (a partial change would leave the button and the tests on the old marks). Material / moderate / material. Confidence 4. | Material after round 2. Attention item. Not decided. | Recommend B. Do not build until the principal picks. B is Yes or No, one optional questions box, and a desk view that is shown, not saved, and cannot turn the button on. Old pass or not-yet values are rejected, not converted. desk-reviews/ had zero files. | A omits the perspective. C would store the desk view as the person's review. The round-2 red flag is a build constraint: change the ready rule, the store, and the tests together. | humanReview.ts; HumanReview.tsx; reviewStore.js; D-020; desk-reviews/ empty, checked 26 Nov 2026; principal message 26 Nov 2026. Brief: decisions/D-021-brief.md | Leave the Pass / Not yet form in place. | pending principal |

## Surrogate run 2026-11-26, findings first

The principal did not pick D-021. They said the review should start with the major findings and the case metrics, each finding should be clickable, and the sign-off should be at the bottom. Quick, efficient, and simple. Tier: Lite. A local column. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No lookups. No FMP calls. No secrets stored.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-26) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-022 | What the review column shows first | Lite; reversible layout in this app | B / B / B. No red flag. Materiality minor / moderate / moderate. Confidence 5 / 5 / 4 | Moderate, unanimous, no red flag: decide | Metrics from the stored record, then the three findings collapsed to one row. Click a row to open the report's own wording. One sign-off at the bottom: Yes or Not yet, plus an optional questions line. The four-question form is not above the findings. The sign-off does not clear a gap or publish the library. | A keeps the four questions on top. C adds a written opinion above the findings. B is the order the principal described. | Ready.tsx; findings.ts T1-10, T1-15, T1-18; CaseDesk.tsx; reviewStore.js; principal message 26 Nov 2026 | Restore the four-question form above Ready. | built |

## Surrogate run 2026-11-26, plain findings and chapter checks

The principal asked for hovers and links on the metrics, plain English and severity on the three findings, and whether to hide findings this desk could fix. They also asked where green checks are for story, warm-up, dilemma, data, notebook, twist, coaching, and math check. Tier: Standard. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. D-024 had a second round after a red flag. No FMP calls. No secrets stored. The Math Builder library was read and not written.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-26) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-023 | Whether to hide the three gaps that look fixable | Standard; hiding a recorded gap | A / A / A. No red flag. Minor / minor / minor. Confidence 5 / 5 / 4 | Minor, unanimous: decide | Keep all three. Show plain English and say each is a gap, not a blocker. The 18 Sep 2026 report asks for no edit. The files are in the library, and this desk will not change them. | Hiding them drops a recorded gap. Editing the library is outside this app. The desk cannot fix them. | findings.ts; QA_REPORT.md and MANIFEST.json 2026-09-18; case.json new_coverage note | Restore the report sentences as the only text. | built |
| D-024 | Whether to add eight green chapter checks | Standard; a green mark with no stored result would invent a pass. Round 2 after a red flag. | Round 1: B / B / B. R1c red_flag yes. Moderate / minor / moderate. Round 2: B / B / B. No red flag. Minor / minor / minor. Confidence 5. | Round 2 closed the red flag. Minor, unanimous: decide | Add the eight rows as not recorded. None is green. A test fails if a missing result renders as pass. | No stored check covers those names. A page that renders is not a pass. | rubric.ts grade(); chapterChecks.ts | Delete the chapter row. | built |
| D-025 | Hovers and links on the case metrics | Standard batch; a local explanation | B / B / B. No red flag. Minor / minor / minor. Confidence 4 / 5 / 4 | Minor, unanimous: decide | Each metric has a hover and a link to its definition, source, and date on this page. No link to a library file. | One-word labels do not say what the number means. A disk path is not a page this app serves. | ReviewColumn.tsx; pipeline file 2026-11-24; probes as of 2026-09-18 | Remove the definitions. | built |

## Surrogate run 2026-11-26, where the case is

The principal said the desk has the right pieces and needs to work, and they want to see where the case is. Tier: Lite, then round 2 because one rater flagged a mix of the five steps and the six definitions. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No FMP calls. No secrets stored. The library was not written.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-26) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-026 | How the existing desk shows where the case is | Lite; a local reorder. Round 2 after a red flag about merging two lists. | Round 1: modified A / A / A. R1a red_flag yes. Material / minor / moderate. Round 2: A / A / A. No red flag. Material / minor / moderate. Confidence 5 / 5 / 5 | All three materiality votes differed, so the size is moderate. Unanimous, no red flag: decide | Lead with the five stored steps. A metric definition opens only from its own link. The two totals are not a sixth step. Chapter rows stay not recorded. Verified stays open. | The ladder was already computed and was not on the proof column. Painting chapters green would invent a pass. | place.ts ladder(); ReviewColumn.tsx; chapterChecks.ts; browser walk 26 Nov 2026 | Remove the step list from ReviewColumn. | built. Browser: 5 steps, Verified open, 1 definition opened, 8 chapters not recorded, 3 findings, sign-off off. Tests 37 passed. |

## Surrogate run 2026-11-26, chapter checks and the QA engine

The principal asked why Story, Warm-up, Dilemma, Data, Notebook, Twist, Coaching, and Math check are not recorded, and said they should be part of the QA engine. Tier: Standard. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. R1c read chapterChecks.ts and tests/desk.test.ts. No FMP calls. No secrets stored. The Math Builder library was read and not written.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-26) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-027 | Whether the eight chapter rows become QA-engine checks | Standard; the names are desk labels, and adding engine checks would write another system | A / B / A. No red flag. Moderate / minor / moderate. Confidence 5 / 4 / 5 | Two of three picked A. Size is moderate. No red flag: decide | Leave the eight rows not recorded. Do not add eight checks to the Math Builder QA engine this cycle. Do not relabel T1 or P1–P7 as those chapter passes. | The engine's checks are T1-01 through T1-24 and P1 through P7. None of those names is Story, Warm-up, Dilemma, Data, Notebook, Twist, Coaching, or Math check. The 18 Sep 2026 report has no stored result for those eight names. Mapping a structural pass onto a chapter name would invent a pass. Writing the engine is outside this desk. | chapterChecks.ts; case-readiness SKILL.md Tier 1 and Tier 2; QA_REPORT.md 2026-09-18; D-024 | n/a. No code change. | decided. Rows stay not recorded. Overridden by the principal on 26 Nov 2026. See D-028. |

## Surrogate run 2026-11-26, chapter rubrics

The principal overrode D-027 and ordered the rubrics built in the engine this cycle. Tier: Standard. Round 2 after a red flag that a missing result could render as pass. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No FMP calls. No secrets stored. The Math Builder library was not written.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-26) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-028 | Where the eight chapter rubrics live, and when a row is green | Standard. Principal override of D-027. Round 2 closed the missing-result red flag. | Round 1: A / A / modified A. R1c red_flag yes. Moderate / minor / moderate. Confidence 4 / 4 / 4. Round 2: A / A / A. No red flag. Moderate / minor / minor. Confidence 4 / 4 / 4 | Round 2 unanimous, no red flag. Two raters said minor, so the size is minor: decide | Build the rubric and grader in this app. Driving Age is graded from the criteria. A case with no grader stays not recorded, and a test fails if that case renders pass. A wrong total is not a math pass. Do not write the Math Builder library. | The principal ordered the rubrics this cycle. D-015 still keeps them out of the other repo. Green means the grader returned pass. | chapterRubric.ts; model.ts evaluate(); drivingAgeProof.ts margin 1.7 and P4 PASS; QA report totals 7964.40 and 8100.00 as of 2026-09-18 | Delete chapterRubric.ts and restore chapterChecks() to not-recorded. | built. Browser 26 Nov 2026: 8 pass. Story 223 words. Warm-up 5 items. Math 7964.40 and 8100.00, margin 1.7%. Coaching notes that no live reply was graded. Tests 39 passed. tsc passed. |

## Surrogate run 2026-11-26, desk return and two intakes

The principal said a sign-off should return to the case desk, asked for two more cases to test intake and review, and asked for a view of stages, what is waiting, and progress. Tier: Standard. D-030 had a second round after a red flag on the two gap counts. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No FMP calls. No secrets stored. The Math Builder library was read and not written.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-26) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-029 | Where a successful sign-off goes | Standard batch. A client redirect. | A / A / A. No red flag. Minor / minor / moderate. Confidence 5 / 5 / 4 | Two raters said minor, so the size is minor: decide | Go to /desk as soon as the save succeeds. | The queue is where the next case is. Staying on the case hides that. | HumanReview.tsx; DeskHome.tsx; principal message 26 Nov 2026 | Remove the redirect. | built. Browser: Acton Survey yes returned to /desk and sat under Signed off. That test file was then removed. |
| D-030 | What the two extra cases contain | Standard. Round 2 after a red flag that the gap counts disagree and Acton has no P7. | Round 1: A / A / A. R1a red_flag yes. Moderate / moderate / moderate. Confidence 4 / 4 / 5. Round 2: A / A / A. No red flag. Moderate / minor / minor. Confidence 5 / 4 / 4 | Round 2 closed the flag. Two raters said minor: decide | A Coach's Dilemma and Acton Survey are read-only records. Both gap counts stay visible. Acton P7 stays unrecorded. No margin number. No named gaps. Chapter checks stay not recorded. No student page. | The pipeline file and case.json do not agree on the gap counts. Blending them, or marking a missing probe as a pass, would invent a result. | pipeline_status.json 2026-11-24; a-coachs-dilemma case.json qa run_on 2026-09-01; acton-survey case.json qa run_on 2026-08-20 | Delete libraryProofs.ts and the two review links. | built. Browser: Acton open step Tier 2 probes, 6 of 7, gaps 7 and 1, margin not recorded, 8 chapters not recorded. Coach open step Verified, 7 of 7, gaps 5 and 3. |
| D-031 | How the queue shows progress | Standard batch. A view over stored sign-offs. All three materiality votes differed. | A / A / A. No red flag. Moderate / minor / material. Confidence 4 / 4 / 5 | All three materiality votes differed, so the size is moderate. Unanimous, no red flag: decide | Four groups: Waiting on you, Signed off, Drafts, Not opened. An opened row names its open ladder step. Not-yet stays in Waiting on you. | A stage editor would invent stages the store does not have. A flat list hides what is waiting. | deskQueue.ts; reviews API; ladder(); browser 26 Nov 2026 | Restore the flat queue. | built. Browser: Waiting held Coach and Acton. Signed off held Driving Age. Not opened held 8 cases. |

## Surrogate run 2026-11-27, why the other cases differ

The principal asked why the other cases are not the Driving Age interface and workflow. Tier: Standard. Round 2 after a red flag about grading a case from the wrong source. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No FMP calls. No secrets stored. The library was not written.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-27) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-032 | Whether the other cases should become Driving Age React cases | Standard. A sentence, or a new case app. Round 2 closed the wrong-source red flag. | Round 1: A / A / A. R1c red_flag yes. Moderate / minor / moderate. Confidence 4 / 5 / 4. Round 2: A / A / A. No red flag. Minor / minor / minor. Confidence 4 / 5 / 4 | Round 2 unanimous, no red flag. Size is minor: decide | Keep the published page on the left. Leave chapter checks not recorded. Say on the page that Driving Age is built here and this case is not graded here. Do not port the other cases. | The desk workflow is already the same. The case surface is not, because only Driving Age has a React case and a chapter grader. Porting cases before that evidence exists would let a shared rubric pass the wrong source. | chapterChecks.ts; DrivingAgeWork.tsx; PublishedCase.tsx; LibraryCase.tsx | Delete the sentence. | decided. Sentence added on the library review page. |

## Surrogate run 2026-11-27, whether to fix the gaps

The principal asked what the next step is after the gaps, and whether the agent should fix them before coming back. Tier: Standard. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No FMP calls. No secrets stored. The library was not written.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-27) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-033 | Whether to fix the format gaps before the next review | Standard. One template mismatch, or a case rewrite. | A / A / A. No red flag. Moderate / minor / moderate. Confidence 4 / 5 / 4 | Two raters said moderate. Unanimous, no red flag: decide | Do not rewrite the cases. Show the format mismatch once. Leave stored library gaps unedited. Chapter rows name the missing step and point at that one list. | 187 published pages use the Overview template, including the library's Driving Age page. Fixing Coach or Acton would not clear it, and editing the library is forbidden. The Driving Age gaps T1-10, T1-15, and T1-18 stay as recorded. | findings.ts; format check on A Coach's Dilemma HTML; library search 187 Overview tabs; pipeline snapshot 2026-11-24 | Restore the repeated chapter sentences. | decided. Chapter rows no longer repeat the full tab list. |

## Surrogate run 2026-11-27, story pass bar

The principal said the Coach story does not pass without an audio story and solid animation, and asked for the intake process as a checklist. Tier: Standard. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No FMP calls. No secrets stored. The library was not written. The principal had already ordered the build, so the cycle did not stop to re-ask.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-27) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-034 | What evidence a story needs before it can pass | Standard. The principal named audio and animation. Two raters called the bar material. | A / A / A. No red flag. Material / moderate / material. Confidence 5 / 4 / 5 | The principal ordered this build in the same message. Unanimous pick A. | A story passes only when every beat has an mp3 and the scenes move. The intake checklist shows that row. A silent still is a gap. | The previous Coach story grade passed on four paragraphs and still pictures. That is the shortcut. | Principal message 27 Nov 2026; coachChapters.ts; public/audio/a-coachs-dilemma; browser walk | Delete the audio files and the checklist rows. | built. Four mp3s, 433467, 407554, 326888, and 92830 bytes. Browser: overview-0.mp3 playing, clock 1.31s, pulse animation running. |

## Surrogate run 2026-11-27, chapter surface

The principal asked why Coach's dilemma, data, notebook, and twist miss Driving Age, and why the metrics did not catch it. Tier: Standard. Round 2 after a red flag that those passes do not read the page. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No FMP calls. No secrets stored. The library was not written.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-27) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-035 | Whether four Coach chapter rows may pass without the Driving Age surface | Standard. Round 2 closed the false-pass flag. | Round 1: A / A / A. R1a red_flag yes. Material / moderate / moderate. Confidence 5 / 4 / 4. Round 2: A / A / A. No red flag. Material / minor / minor. Confidence 5 / 5 / 4 | Round 2 unanimous, no red flag. Two raters said minor: decide | Dilemma, data, notebook, and twist pass only with choice cards, a table and chart, stepped notebook with a visual, and a twist film. The current page is a gap on each. | The grades were constants. They did not look at the page, so a thin chapter stayed green. | DilemmaCards.tsx; DataChapter via DrivingAgeWork.tsx; CoachWork.tsx; coachChapters.ts | Restore the four constant passes. | decided. The four rows are gaps on the current page. |
| D-036 | Whether to rebuild those four chapters in this cycle | Standard batch. Round 2. All three materiality votes differed. | Round 1: A / A / A. R1a red_flag yes. Moderate / moderate / moderate. Confidence 4 / 5 / 4. Round 2: A / A / A. No red flag. Material / moderate / minor. Confidence 5 / 5 / 4 | All three materiality votes differed, so the size is moderate. Unanimous, no red flag: decide | Do not rebuild the four chapters in this change. The grade is the change. | A rebuild in the same edit would hide the false pass before the test records it. | CoachWork.tsx; DrivingAgeWork.tsx | Start the four-chapter rebuild. | decided. Pages were not rebuilt. |

## Surrogate run 2026-11-27, one intake cycle

The principal asked how the process runs end to end without a stop at each gap, and named Air Traffic Controller as the UAT. Tier: Standard. Round 2 after a red flag that a single UAT count could blend the two gap lists. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No FMP calls. No secrets stored. The library was not written.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-27) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-037 | When one named intake returns to the principal | Standard. One case rebuild in this app. Round 2 closed the blended-count flag. | Round 1: modified A / A / A. R1a red_flag yes. Moderate / moderate / moderate. Confidence 4 / 5 / 4. Round 2: A / A / A. No red flag. Minor / minor / minor. Confidence 5 / 4 / 4 | Round 2 unanimous, no red flag. Size is minor: decide | One cycle finishes the checklist and returns once. A red row is built in that cycle. Stop early only on a hard line. The return keeps pipeline gaps and case.json gaps separate, and leaves a missing probe unrecorded. | Stopping at the grade or after each chapter is the back-and-forth. The two gap lists are different records. | Principal message 27 Nov 2026; STATE.md; intakeChecklist.ts; pipeline_status.json air-traffic-controller; case.json qa 2026-08-17 | Delete the Air Traffic Controller page in this app. The library was not written. | built. Six mp3s: 252909, 301392, 107041, 237444, 400030, 158032 bytes. Browser: overview-0.mp3 playing, clock 1.37s, pulse animation running. Gaps 9 and 2. P7 unrecorded. Open step is Tier 2 probes. |

## Surrogate run 2026-11-27, stored metrics and the presentation bar

The principal asked how the end-to-end presentation bar stays in the process, and why 9 gaps and 6 of 7 probes still show while the chapter rows pass. Tier: Standard. D-038 went to round 2 after a red flag that a shared edit could rescore a returned case. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No FMP calls. No secrets stored. The library was not written.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-27) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-038 | How the presentation bar stays in the process | Standard. Round 2 closed the rescore flag. | Round 1: modified A / A / A. R1a red_flag yes. Moderate / minor / moderate. Confidence 4 / 5 / 4. Round 2: A / A / A. No red flag. Minor / minor / minor. Confidence 5 / 4 / 4 | Round 2 unanimous, no red flag. Size is minor: decide | Add pictures, formatted tables, term hovers, and source links to the shared intake checklist. Grade the next named case with that bar. Do not rescore Driving Age or A Coach's Dilemma. Do not rewrite the shared chapter rubric. Do not write the library. | The bar lived only in the Air Traffic Controller grader, so the next case would skip it. Applying it backward would rescore cases that already returned. | chapterRubric.ts; atcChapters.ts; intakeChecklist.ts; D-015 | Delete the Present the data row. | built. The row is on the intake list. Returned cases stay not-recorded. |
| D-039 | Whether the review says the stored counts were not refreshed | Standard. One line on the review. All three materiality votes differed. | A / A / A. No red flag. Material / minor / moderate. Confidence 5 / 5 / 5 | All three materiality votes differed, so the size is moderate. Unanimous, no red flag: decide | Lead the metrics with one line. The stored counts stay. P7 is named as not run. | Chapter passes are not the pipeline gaps. Changing 9 to 0 would invent a new library result. | pipeline_status.json 2026-11-24; case.json qa 2026-08-17; DOCTRINE_LEDGER.md MCS-48, 2026-09-03; ReviewColumn.tsx | Delete the headline. | built. The headline is on the Air Traffic Controller review. |

## Surrogate run 2026-11-27, publication-grade story frames

The principal asked for pictures of the cities, a clearer reason the plane is flying, and how this story reaches publication grade. Tier: Standard. Round 2 after a red flag that the city photos were not in the app, so a new check could not go green yet. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No FMP calls. No secrets stored. The library was not written. Spoken captions and audio were not changed.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-27) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-040 | How the Air Traffic Controller story reaches publication grade | Standard. Reversible frames in this app. Round 2 closed the missing-photo flag. | Round 1: modified A / A / modified A. R1c red_flag yes. Moderate / moderate / moderate. Confidence 4 / 4 / 4. Round 2: A / A / A. No red flag. Moderate / minor / moderate. Confidence 4 / 4 / 4 | Round 2 unanimous, no red flag. Two raters said moderate, so the size is moderate: decide | Put credited photographs and the published reason on the four existing frames. Beat 1 uses the background wording as a label, not a new caption. The story row stays a gap until Kahului, Sea-Tac, and San Francisco are on the frames. The storm frame keeps the note that Typhoon Ignacio is fictional and differently dated. No new beats, no new audio, no shared-rubric rewrite, no rescore, no library write. | The overview never said why the flight left Maui, and the frames named the airports in type. The reason and five photographs were already on the Data tab. New narrated beats would lengthen the film. Leaving the diagrams would leave the cities as words. | ATC_BACKGROUND and ATC_IMAGES in atcCase.ts; atcStory.ts; atcFigures.tsx; atcChapters.ts; D-015; D-038. Kahului photo: Larry D. Moore, CC BY 4.0, 2021. SFO photo: Ken Lund, CC BY-SA 2.0, 2013. | Delete the two new photographs and the place check in the Air Traffic Controller story row. | built. kahului-airport.jpg and sfo-airport.jpg are on the frames with the tower, the track, the 737, and the storm. Desk tests 36 passed. |

## Surrogate run 2026-11-27, repeatable film and the twist

The principal asked for narration speeds of 1, 1.25, 1.5, and 2, a way to move between frames, a repeatable plan, and the same picture treatment on the twist. Tier: Standard. The work stays in this app. Raters R1a, R1b, R1c, each a fresh context, model grok-4.7. No FMP calls. No secrets stored. The library was not written. Spoken captions and audio files were not changed.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-11-27) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-041 | How the picture film becomes repeatable, including speed, frame controls, and the twist | Standard. Reversible player controls and one intake row. | A / A / A. No red flag. Moderate / moderate / moderate. Confidence 4 / 4 / 4 | Unanimous, no red flag. Size is moderate: decide | Add 1, 1.25, 1.5, and 2, plus Previous and Next, to the shared player. Rebuild both Air Traffic Controller twist beats with photographs already in the app and the published organ, San Francisco, Kahului, and D1–D5 facts. Add the intake row Film the places, graded on this case for the story and the twist, and not-recorded for Driving Age and A Coach's Dilemma. Do not rewrite the shared chapter rubric. Do not rescore those cases. Do not write the library. | The twist was one night card on both beats, so the picture bar never reached it. The player already switches clips when the frame index changes, so speed and previous/next do not need new audio. Rewriting the shared rubric would fail the returned cases. | StoryVideo.tsx; atcFigures.tsx twist; atcStory.ts ATC_TWIST; atcChapters.ts twist row; intakeChecklist.ts; D-038; D-040 | Delete the speed and frame buttons, the twist photographs on those two beats, and the Film the places row. | built. Playback at 1.5 stayed on overview-0.mp3. Next moved to the following frame. Twist beat 1 shows SFO and Kahului. Twist beat 2 shows the OGG–SEA track and D1–D5 unchanged. Desk tests 36 passed. |

## Surrogate run 2026-12-08, platform sequencing and learner SoR

Principal asked to plan work for cases, curriculum context, assignments, submissions, feedback, and next-case suggestions, with the Math Builder dashboard as wider context. Tier: Full, batch of two questions (material architecture and sequencing vs D-016/D-037). Raters R1a, R1b, R1c, each a fresh context. No FMP calls. No secrets stored. Evidence from this repo, Math Builder admin_core (read-only), PRD, STATE, decision log. Review packet: decisions/PLATFORM_PLAN.md.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-08) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-042 | Primary sequencing for the next 2-3 build cycles | Full. Split moderate with red flags on incomplete ops spine. | modified A / B / A. R1c red_flag yes. Material / moderate / material. Confidence 4 / 4 / 4 | Principal decision 2026-12-08 | **Modified A.** One-case-per-cycle intake plus per-case ops gate before a case is assignable. Cycle 14 implements spine slice and closes gate for air-traffic-controller. | Principal message 2026-12-08: Modified A. | STATE.md; PLATFORM_PLAN.md | Reorder cycles in PLATFORM_PLAN.md | decided by principal; cycle 14 built |
| D-043 | System of record for assignments, submissions, progress, feedback | Full. Material architecture. | A / A / A. R1c red_flag yes (Neon not fully authoritative for events). Material / material / material. Confidence 5 / 4 / 4 | Material: attention item with unanimous recommendation. | Recommend A: Neon is the only learner write store; Math Builder corpus and curriculum_tree stay read-only. Reject C. Do not keep admin_core JSON as co-writer. Finish migrating events off localStorage authority. | Three raters agree dual store risks integrity. db.js already models the learner domain. D-015 forbids library writes. admin_core remains the spec for assignment state machine and suggest_cases logic to port, not to run in parallel. | D-011 D-015; db.js; events.ts; admin_core.py; MCS-42 doctrine ledger | Stop writing learner state to Neon; revert only by restoring a backup | pending principal |

## Principal decisions 2026-12-09

| ID | Question | Tier / reason | Votes | Bar applied | Action | Rationale | Sources | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-043 | Neon SoR for learner state | Principal decision | Principal: A | Principal | Neon is the sole write store for learners, assignments, progress, submissions, and events. Math Builder corpus and read-models stay read-only. No dual JSON sync. | Principal message 2026-12-09: confirm D-043. | Prior surrogate run 2026-12-08 | Restore dual-store only by explicit future decision | decided by principal |

## Surrogate run 2026-12-09, cycle 15 scope

Batch after D-043 confirmation. Tier: Standard (one cycle slice; materiality split). Raters R1a, R1b, R1c fresh context. Evidence: STATE cycle 15 inputs, PLATFORM_PLAN cycles 2-3, shippedCases (2 cases), CoachWork submit stub, tsc Term errors, unanimous Modified A + D-043.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-09) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-044 | Cycle 15 primary build slice | Standard. Unanimous A; all three red_flag yes (Coach ops wiring + scope). Material / moderate / material. Confidence 4 / 4 / 4 | Moderate unanimous with red flags: decide A with constraints. | Ship A Coach's Dilemma through the per-case ops gate (route, catalog, submit, shippedCases). Defer suggest_cases + self_assessment to cycle 16 per PLATFORM_PLAN. Do not add to shippedCases until ops gate passes. | PLATFORM_PLAN cycle 2 before cycle 3. D-037 one named intake. AtcWork is the submit template. B inverts plan; C splits primaries and waives twist bar. | STATE.md; PLATFORM_PLAN.md section 7; server/shippedCases.js; CoachWork.tsx; App.tsx; D-035 D-036 | Remove coach from shippedCases and route | decided; cycle 15 built |

## Surrogate run 2026-12-09, cycle 16 scope

Tier: Lite. Question: when Hero self-assessment unlocks suggest. Options: A faithful port (reviewed_by_guide required), B immediate suggest on save, C preview mode flag. Evidence: admin_core suggest_cases returns [] without reviewed; PRD R13; D-043 Neon SA column.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-09) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-045 | When ranked suggestions appear for a Hero | Lite | A / A / A. No red flag. Minor / minor / minor. Confidence 5 / 5 / 4 | Minor unanimous: decide | Port admin_core gate: suggestions only when reviewed_by_guide. Hero edits reset review. POST /api/desk/review-journey sets reviewed for guide desk auth (interim until guide room). | B would show unvetted rankings; C adds a second product mode. | admin_core.py suggest_cases; PRD R13 | Change suggestCases guard | decided; cycle 16 built |

## Surrogate run 2026-12-09, process documentation format

Principal: develop our own process plan from work and learnings; humility that standards improve; major miss (P7 / library vs desk / scattered docs). Tier: Full — material architecture for how knowledge is stored and cited. Raters R1a, R1b, R1c, fresh context, grok-4.7-high. No FMP. Evidence: DECISION_LOG D-015 D-037 D-039, STATE, PLATFORM_PLAN, Math Builder DOCTRINE_LEDGER shape, intakeChecklist.ts, principal P7 messages 2026-11-27.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-09) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-046 | What format holds 2.0 process and doctrine | Full. Material architecture; two raters red_flag on blending record classes. | modified B / B / modified B. R1a and R1c red_flag yes. Material / moderate / moderate. Confidence 4 / 4 / 4 | Material: attention item with unanimous modified B | **Three layers:** `decisions/DOCTRINE.md` (MB2-xx hard lines + humility clause), `decisions/PROCESS.md` (cycle, record classes, change log), keep DECISION_LOG + STATE; PLATFORM_PLAN stays platform sequencing only. **Not** a full MCS lifecycle clone in 2.0; **not** one merged PROCESS_PLAN. Add MB2 enforcement pointers in tests over time. **Companion:** [`CASE_LIFECYCLE.md`](./CASE_LIFECYCLE.md) (D-051). **Scale:** [`CASE_PORT_TEMPLATE.md`](./CASE_PORT_TEMPLATE.md) + per-case wave boards in PROGRESS_WAVES. | Cloned MCS ledger would duplicate the library writer or stay unwired. One merged plan recreates the P7 confusion (library snapshot vs desk bar). Modified B adds stable MB2 ids without PROPOSED→VERIFIED machinery we cannot wire yet. | Pack items 1–7; DOCTRINE.md; PROCESS.md; principal 2026-12-10 | Delete MB2 docs and restore PLATFORM_PLAN §4 prose | **decided** — principal 2026-12-10: *go with your recommendation*; adopt DOCTRINE + PROCESS + DECISION_LOG + STATE + CASE_LIFECYCLE; wave factory via CASE_PORT_TEMPLATE |

## Surrogate run 2026-12-09, desk P7 re-run for Air Traffic Controller

Principal: re-run P7 on Air Traffic Controller because it is current QA knowledge; not applicable without a reason is wrong when the probe exists. Tier: Standard. R1b: B (desk run, library unchanged). R1a/R1c unavailable (usage limit). Cold-read on desk packet via fresh subagent (Grok 4.7). No library write.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-09) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-047 | Where the Air Traffic Controller P7 re-run lives | Standard; desk UI overlay, library read-only | B / B / incomplete | Two of three implicit; principal ordered run: decide | Run MCS-48 P7 on the rebuilt case in this app. Record verdict in `atcP7Record.ts` and `desk-reviews/`. Overlay display via `probeOverlay.ts`; `libraryProofs` P7 stays null. | Principal rejected leaving P7 un-run; D-015 forbids rewriting library case.json. Desk record class is separate from 17 Aug 2026 six-probe gate. | MCS-48; D-015; D-039; tier2_probes.py mechanical READY on library HTML; desk packet atc-p7-packet.md | Remove probe overlay and desk P7 record | built. Verdict FAIL: mechanical PASS; cold-read named 6 concepts (great-circle, %N1, Mach, KIAS, haversine, indicated airspeed). Ladder: 7 of 7 recorded, 1 FAIL. |

## Surrogate run 2026-12-09, dilemma context QA metric (batch)

Principal (QA): dilemma must be checked for **context and importance** (Acton: mascot vs nickname, survey vs sampling); wire for **future** intakes; do not adjudicate prior cases. Tier: **Lite** — reversible desk checks, no library write. Raters R1a/R1b/R1c, coding lenses. No FMP.

**Evidence pack (as-of 2026-12-09):** (1) `intakeChecklist.ts` + `chapterRubric.ts` dilemma rows only enforced two cards, no answer printed. (2) Acton desk work added `actonDilemma.ts`, Network context on Dilemma tab. (3) MB2-07 returned cases not rescored. (4) Principal message 2026-12-09: forward-looking QA metric, not retro cases.

**Question:** How to enforce dilemma clarity on intake? **A** — human sign-off only (extends `humanReview.ts`). **B** — machine bundle per case required for all shipped cases now. **C** — hybrid: `gradeDilemmaContext` + bundle registry; **gap** when bundle fails; **not-recorded** when no bundle; new ports must file a bundle.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-09) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-048 | Dilemma context and importance on intake | Lite; minor/moderate; reversible | C / C / modified C (bundle + Dilemma-tab UAT note in PROCESS) | Moderate unanimous: decide | **Pick C.** Add `dilemmaContext.ts`, `dilemmaContextBundles.ts` (Acton first), intake row, ReviewColumn desk metric, MB2-11; Acton `dilemma` chapter requires context pass. | B would fail Coach/ATC/Driving until backfilled; contradicts principal. A does not machine-check the Acton lesson. | Pack 1–4; `actonDilemma.ts` | Remove MB2-11 row and dilemma intake row | decided; cycle 17 built |

## Build record 2026-12-10, D-016 guide exception home (cycle 20)

Principal sequencing (D-016): guide work after cases. No new surrogate vote; implementation slice only.

| ID | Question | Tier / reason | Votes | Bar applied | Action | Rationale | Sources (as-of 2026-12-10) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-049 | First guide exception home slice | Build; executes D-016 direction | n/a | n/a | Neon `buildExceptions` + `GET /api/guide/exceptions` + `/guide` counts and row actions | Fulfills PLATFORM_PLAN cycle 4; matches `tests/exceptions.test.js` kinds | `server/exceptions.js`; `admin_core` read-only; STATE cycle 20 | Remove route and guideExceptions loader | built. **62** tests pass (`test:desk`). |

## Surrogate run 2026-12-10, cycle 21 primary build focus

**Plan:** Type scope/process + coding; size moderate (starts multi-cycle intake); tier Standard (five doc lookups, no code doubt). Deciding facts: PLATFORM_PLAN cycle 5 vs Track C R3 partial stub; Phase 1 sign-off open; codebreaker absent from repo. Rater context: STATE.md gate + cycle 21 inputs; PLATFORM_PLAN.md §5–7; CASE_PORT_BACKLOG.md Phases 1–2; shippedCases.js; app.js guide/confirm provisional_feedback. Batch: this question only. Output: D-050 log + codebreaker scaffold if A wins.

**Evidence pack (as-of 2026-12-10):** (1) STATE cycle 20 closed guide exception home; 4/4 shipped; human Acton/Coach desk sign-off open; cycle 21 inputs list R3 + codebreaker. (2) PLATFORM_PLAN §7 cycle 5 = next library case intake; cycle 4 exceptions done c20; R3 provisional feedback still not built as product slice. (3) CASE_PORT_BACKLOG Phase 1 = sign-off + optional Coach P7; Phase 2 first = codebreaker; no app route yet. (4) shippedCases.js four cases only; PORT_IN_PROGRESS was empty. (5) D-016 cases-then-guide; c20 was allowed Track C exception. (6) D-037 one named intake per cycle — cycle 21 should name codebreaker if port starts. (7) POST `/api/guide/confirm` already sets draft `provisional_feedback` on reviewed without body — partial R3, not dedicated guide API. (8) MB2-11 dilemma bundle at ship, not route scaffold.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-10) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-050 | Cycle 21 primary build focus (A codebreaker scaffold / B R3 placeholder / C Phase 1 hygiene only) | Standard; moderate sequencing | A / A / A. No red flag. Moderate / moderate / moderate. Confidence 4 / 4 / 4 | Moderate unanimous: decide | **Pick A.** Scaffold Phase 2 **codebreaker**: `CodebreakerWork`, route, `PORT_IN_PROGRESS`; do **not** add to `shippedCases` or assign until intake passes. Defer R3 dedicated stub and Coach P7 to parallel cycle-22 inputs. | Aligns PLATFORM_PLAN cycle 5 and D-016 case focus after guide exception; reversible route shell; B duplicates partial confirm stub; C blocks hero_gap without principal-only work product. | Pack 1–8; raters R1a R1b R1c | Remove codebreaker route and PORT_IN_PROGRESS rows | built. **63** desk-node tests pass (`shipped-cases` +1); `npm run build` OK |

## Surrogate run 2026-12-10, process comfort (conversation → UAT)

**Plan:** Type scope/process; size moderate (process gap vs codebreaker scaffold pain); tier **Standard** (doctrine/process/waves already in repo; comfort judgment). Deciding facts: whether three-layer docs suffice without lifecycle map; whether student route needs doctrine gate vs ops-only; D-046 still pending principal (this run does **not** decide D-046). Rater context: DOCTRINE.md, PROCESS.md, PROGRESS_WAVES.md, D-046 row, intakeChecklist.ts, opsGate.ts, STATE.md, CODEBREAKER_PORT_BRIEF.md. Batch: D-051 only. Output: lifecycle artifact if B/C wins; D-051 log. No FMP.

**Evidence pack (as-of 2026-12-10):** (1) D-046 surrogate 2026-12-09: unanimous modified B → DOCTRINE + PROCESS + DECISION_LOG/STATE; reject full MCS ledger clone; **outcome pending principal** (STATE.md, PROGRESS_WAVES § D-046). (2) DOCTRINE MB2-01–11 separate library, desk adjudication, chapters, human marks; no route≠ship row before today. (3) PROCESS §2–3 intake cycle and record classes; no single conversation→UAT table. (4) PROGRESS_WAVES Waves 0–5; codebreaker hard line corpus ≠ ship; PORT_IN_PROGRESS until Wave 5. (5) D-050/c22: student route without `shippedCases`; tests lock PORT_IN_PROGRESS. (6) intakeChecklist + chapterRubric: machine intake vs chapter labels not T1/T2 (D-020, D-027). (7) opsGate.ts: assign gate separate from intake checklist. (8) Pain: scaffold mistaken for ship QA; desk `/desk/library/…` vs student `/case/…`. (9) Principal 2026-12-10: get process down. (10) UAT: `uatWalk.ts`, `UAT_STORY_FILM_WALK_BAR` for photo-film cases. (11) Fixes along the way: per-cycle STATE, append-only DECISION_LOG, wave checklists.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-10) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-051 | Comfortable with conversation → build → T1/T2 → QA → fixes → UAT? (A docs enough / B lifecycle doc + route gate / C hybrid) | Standard; moderate process | modified C / C / modified C. No red flag. Moderate / minor / moderate. Confidence 4 / 4 / 4 | Moderate, 3/3 hybrid C: decide | **Pick C.** Add `CASE_LIFECYCLE.md` (map + checklist + shippable table); PROCESS.md §6 cross-link; **MB2-12** visible route ≠ assignable; keep early route for UAT (D-050); **no** MCS ledger clone; **no** new gate blocking routes. D-046 format remains **principal** decision. | A left false-shippable gap (URL vs intake vs library PASS). B’s standalone ledger duplicates D-046 layers; blocking routes would break scaffold→UAT order. C matches raters: one lifecycle map, existing ops/intake gates. | Pack 1–11; R1a R1b R1c; `CASE_LIFECYCLE.md` | Delete CASE_LIFECYCLE.md §; remove MB2-12 and PROCESS §6 | decided; docs built |

## Surrogate run 2026-12-10, curriculum map completeness

**Plan:** Type coding/build + scope; size moderate (reversible UI, no Neon writes); tier **Standard** (repo tests, file reads, API 401 probe; no browser UAT with guide session). Deciding facts: what shipped vs user ask (graphical Khan model); silent 40-interest cap; auth/UAT; whether to call delivered. Rater context: `CurriculumMapView.tsx`, `curriculumMap.js` explorer, `GuideCurriculum.tsx`, `tests/curriculum-map.test.js`, `PLATFORM_PLAN.md` §2, principal message “seems unfinished”. Batch: D-052 only. Output: status doc + log + scope decision for principal. No FMP. No secrets in log.

**Evidence pack (as-of 2026-12-10):** (1) User asked graphical cases→curriculum→careers, Khan/Common Core model at `/guide/curriculum`. (2) Built: 3-column map (spine groups/skills, phased branches, filtered interests), mastery rings, detail strip; `explorer` on `buildCurriculumMap`; ops table tab kept. (3) Gaps: not SVG/graph; `slice(0,40)` on interests; no Khan URLs on skills; signature skills not in UI; no component/E2E tests; API `401` without auth; readmodel + API restart required. (4) `node --test tests/curriculum-map.test.js` pass 2/2; `npx tsc -b` pass. (5) All three raters: **do not** call delivered; **keep** UI (no revert). (6) Read-only readmodel doctrine unchanged.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-10) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-052 | Is curriculum map “finished”? (A call delivered / B block until full graph+Khan / C phased gates) | Standard; moderate; R1a+R1c red_flag on silent cap + no UAT | B / modified B / modified A+C gates. Material / moderate / moderate. Confidence 4 / 4 / 4 | Moderate split + red flags: **attention item** for v1 scope; surrogate records status | **Not delivered.** Keep scaffold. **Recommend C:** v1 done = remove/labe cap + signature skills in detail + one guide browser UAT; Wave 2 = graph canvas, Khan links, lazy payload, frontend tests. See `decisions/CURRICULUM_MAP_V1_STATUS.md`. | Matches user intuition and raters: valuable MVP, mislabeled if called finished; R1a integrity on hidden 40-cap; full B blocks on Khan data not in spine. | Pack 1–6; R1a R1b R1c; status doc | Revert per status doc § Reverse | superseded by principal 2026-12-11 (accept current map) |

## Surrogate run 2026-12-10, multi-store handling (Neon vs fs vs cache)

**Plan:** Type scope/process + coding/build seam; size **moderate** (doctrine doc + small client/API enforcements, reversible); tier **Standard** (repo code, D-043/MB2-08 already decided architecture; this run closes implementation gap). **Deciding facts:** whether current split is correct per D-043; events/progress authority vs PLATFORM_PLAN “localStorage-first”; fs submit mirror on Vercel; whether coach/desk belong in Neon. **Rater context:** `server/db.js`, `server/app.js` submit path, `src/lib/events.ts`, `src/lib/syncProgress.ts`, `src/lib/journey.ts`, `decisions/DOCTRINE.md` MB2-08, D-043 row, PLATFORM_PLAN §5 Track A.1. **Output:** `DATA_RECORDS.md`, MB2-13, hydrate/retry code, log row. **Batch:** D-053 only (agile cycle 24 spine). No FMP. No secrets in log.

**Evidence pack (as-of 2026-12-10):** (1) D-043 principal: Neon sole learner write store; corpus read-only; finish events migration (DECISION_LOG). (2) MB2-08 doctrine matches four non-Neon buckets user listed (corpus, desk fs, localStorage, stateless Coach). (3) `events.ts` writes local first, POST async; hydrate merges remote over local on id — but no retry of failed POSTs; comment claims Neon authoritative. (4) Journey/progress: `syncProgress` POSTs to Neon but bootstrap never hydrates journey keys from `assignments.progress`. (5) `app.js` always attempts fs submit mirror; comment says Vercel read-only. (6) Coach has no table; only event types in clients. (7) PORT_IN_PROGRESS codebreaker Wave 5 needs submit path clarity. (8) No `DATA_RECORDS.md` before this run. (9) `CASE_LIFECYCLE.md` covers desk/library only, not learner stores.

**Question:** How should 2.0 handle the multi-store split? **A** Affirm split per D-043 + document in `DATA_RECORDS.md` + enforce Neon authority (progress hydrate, event retry, gated submit export). **B** Document only, defer code. **C** Expand Neon (coach transcripts, desk reviews, corpus pointers).

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-10) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-053 | Multi-store handling | Standard; moderate implementation of decided architecture | modified A / modified A / A. No red flag. Moderate / moderate / moderate. Confidence 5 / 4 / 4 | Moderate, unanimous modified A: decide | **Pick modified A.** Add `DATA_RECORDS.md`, **MB2-13**, progress hydrate on bootstrap, event retry on hydrate, `SUBMISSION_EXPORT` gate; keep corpus/desk/coach out of Neon. Reject B (integrity gap remains). Reject C (violates MB2-01 desk class + scope creep). | R1a: dual authority on journey/events risks guide/dashboard drift. R1b: C overbuilds; B insufficient for Wave 5. R1c: Track A.1 before codebreaker submit verification. | Pack 1–9; R1a R1b R1c; built files | Revert DATA_RECORDS + MB2-13 + hydrate/retry/export per doc § Reverse | decided; built cycle 24 |

## Surrogate run 2026-12-10, Wave 4+ photo-film still selection

**Plan:** Type coding/build + scope/process; size **moderate** (desk rubric + cold-chain assets, reversible); tier **Standard** (repo code/tests, case-story-film skill, PROCESS D-041, principal complaint). **Deciding facts:** whether machine intake falsely passes placeholder reuse; whether corpus HTML alone supplies beats; coach/codebreaker good vs cold-chain 2-asset pattern. **Rater context:** `coldChainFigures.tsx`, `coldChainFilm.ts`, `coachFilm.ts` / `codebreakerFilm.ts`, `caseStoryFilm.ts`, `photoFilmBeatAssets.ts`, PROCESS §3 step 4, DOCTRINE MB2-12. **Batch:** D-055 only (D-054 reserved for curriculum map UX). **Output:** hybrid bar + cold-chain rebuild. No FMP.

**Evidence pack (as-of 2026-12-10):** (1) Cold Chain: 9 beats, 2 Wikimedia files — `coldStore` on beats 0/1/4/5/6, `motorcycle` on 2/3/7/8 (`coldChainFigures.tsx`). (2) `coldChainPhotoFilmGaps()` / `photoFilmIntakeStatus` only grade teaching **lines** in `coldChainFilmText()` — reuse passes (desk.test.ts asserts pass). (3) Coach: 6 distinct assets; Codebreaker: 4 assets (some reuse across beats, better than 2). (4) Navigation: 2 assets (same placeholder risk; not fixed this run). (5) case-story-film skill: one frame per beat, Wikimedia + credits. (6) PROCESS D-041: photo film bar, no per-beat uniqueness rule before this run. (7) Cold Chain corpus proof read-only; no published HTML still manifest in repo for B-only sourcing. (8) UAT `uatWalk.ts` notes voice+photo 10 Dec 2026. (9) Audio: mp3s on disk; d8c59515 fix — `clip` + `StoryVideo` `narrationClipName`, missing `/audio/` SPA fallback hardened.

**Question:** How MUST Wave 4+ ports source stills per beat? **A** strict per-beat Wikimedia + corpus audit before intake green. **B** corpus-only from published HTML assets. **C** hybrid — Wikimedia/corpus/generated per beat semantics + desk `beatPhotoFilmReuseGaps` blocks generic full-frame reuse.

**R1a (integrity):** modified C · red_flag no · moderate · 5 — Machine pass on 2 stills is false green; require unique full-frame `src` per beat with honest credits; corpus audit alone does not block lazy ports.

**R1b (scope):** modified C · red_flag no · moderate · 4 — A blocks intake on audit work most ports lack; B fails when HTML has no beat map; C enforces bar without new principal gate.

**R1c (sequencing):** modified C · red_flag no · moderate · 4 — Add shared helper + per-case beat manifest in `*Film.ts`; cold-chain first; navigation/coach reuse backlog optional follow-ups.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-10) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-055 | Wave 4+ per-beat still selection (A audit gate / B corpus-only / C hybrid rubric) | Standard; moderate; reversible assets + desk helper | modified C / modified C / modified C. No red flag. Moderate / moderate / moderate. Confidence 5 / 4 / 4 | Moderate, unanimous modified C: decide | **Pick modified C.** `beatPhotoFilmReuseGaps`; `COLD_CHAIN_*_BEAT_PHOTOS` + 10 Wikimedia files; PROCESS §3 step 4 updated. Reject A (audit gate not wired). Reject B (corpus stills not in repo per beat). | Principal complaint matches pack item 1–2; raters agree teaching-line gaps are insufficient. | Pack 1–9; R1a R1b R1c; cold-chain build | Revert `photoFilmBeatAssets.ts` + cold-chain images; restore 2-placeholder film | decided; cold-chain rebuilt |

## Surrogate run 2026-12-10, curriculum map UX workflow

**Plan:** Lite; moderate reversible layout. Pack: screenshot clip + `max-height: 72vh` panels under flow graph; redundant branch column. Batch: D-054.

| ID | Question | Tier / reason | Votes | Bar applied | Action | Rationale | Sources | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-054 | Map workflow A scroll / B rail+2-col+sticky / C tabs | Lite | mod B / B / B | Unanimous: decide | Branch phase **rail**; **collapsible** flow; **2 columns** (spine scoped to branch + interests); **sticky detail** with branch cases/flags; remove nested 72vh scroll | Fixes cut-off; not best possible with 3 cramped columns | CSS + CurriculumMapView 2026-12-10 | Restore 3-col layout | built |

## Surrogate run 2026-12-11, principal review after machine green

**Plan:** Type scope/process + coding/build; size **moderate** (desk gate + docs + navigation film assets, reversible); tier **Standard** (repo code/tests, principal 2026-12-11 directive). **Deciding facts:** whether human sign-off is blocked today when intake has gaps; whether doctrine-only (A) prevents scaffold mistaken for ship; whether server can enforce without duplicating intake logic. **Rater context:** `intakeChecklist.ts`, `HumanReview.tsx`, `ReviewColumn.tsx`, `CASE_LIFECYCLE.md` step 11, DOCTRINE MB2-12, D-055 false-green on navigation reuse, `npm run test:desk`. **Batch:** D-056 only. **Output:** MB2-14, hybrid gate, navigation D-055 completion, case audit. No FMP.

**Evidence pack (as-of 2026-12-11):** (1) Principal: work not done until cases pass; no desk review until machine green. (2) `intakeGapCount` exists; sign-off only checked `reviewReady(answer)` — gaps did not block Yes (HumanReview.tsx prior). (3) Cold Chain D-055 done; Navigation still 2 full-frame stills across 8 beats (`navigationFigures.tsx`); `navigationPhotoFilmGaps()` did not call `beatPhotoFilmReuseGaps` — intake could show film pass. (4) MB2-12 route≠ship; CASE_LIFECYCLE step 11 did not machine-gate sign-off. (5) `listStoryAudio` + chapter/intake builders testable in `desk.test.ts`. (6) Seven target cases: 4 shipped + 3 `PORT_IN_PROGRESS`. (7) Human ladder items remain open: Verified (Acton/Coach), library P7 not in file (ATC/cold-chain/navigation). (8) tsx can load `machineIntake.ts` on POST reviews in Node 26.

**Question:** How to enforce principal review only after machine green? **A** Doctrine/process only. **B** Hard gate: block sign-off unless `intakeGapCount===0` + optional queue banner. **C** Hybrid: MB2-14 + desk UI/API block + `test:desk` asserts per shipped/port case.

**R1a (integrity):** modified C · red_flag no · moderate · 5 — Sign-off while narration/film/uat rows are gap is the scaffold false-green pain; must block UI and API; tests lock 7-case set.

**R1b (scope):** modified C · red_flag no · moderate · 4 — A does not change behavior; B alone omits doctrine row; C adds one helper and reuses intake checklist without MCS ledger.

**R1c (sequencing):** C · red_flag no · moderate · 4 — Wire gate first; finish navigation `beatPhotoFilmReuseGaps` in same cycle so audit goes green; ladder P7/Verified stay human.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-11) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-056 | Enforce principal review only after machine intake green (A docs / B hard gate / C hybrid) | Standard; moderate; reversible desk behavior | modified C / modified C / C. No red flag. Moderate / moderate / moderate. Confidence 5 / 4 / 4 | Moderate, unanimous modified C: decide | **Pick modified C.** Add **MB2-14**; `machineIntake.ts`; block sign-off in `HumanReviewForm` + POST `/api/desk/reviews`; desk + PROCESS + CASE_LIFECYCLE updates; `test:desk` asserts 0 intake gaps for shipped + `PORT_IN_PROGRESS`; complete Navigation D-055 stills. Reject A (no enforcement). Reject B without doctrine (harder to teach). | Matches principal gate and D-055 lesson; does not fake Verified or P7. | Pack 1–8; R1a R1b R1c | Remove MB2-14; revert HumanReview + app POST guard; drop machineIntake test | decided; built |

## Surrogate run 2026-12-11, navigation film semantics + image sourcing skill

**Plan:** Type coding/build + scope/process; size **moderate** (navigation assets + skill doc, reversible); tier **Standard** (repo audit, principal 2026-12-11 complaint). **Deciding facts:** whether D-055 navigation “done” still reuses cold-chain bytes; whether teaching-line gaps catch semantic mismatch; whether a separate `case-film-images` skill beats extending `case-story-film`. **Rater context:** `navigationFilm.ts`, `navigationFigures.tsx`, `public/images/navigation/` MD5 vs `cold-chain/`, `navigationStory.ts`, `photoFilmBeatAssets.ts`, D-055 PROCESS bar, `.cursor/skills/case-story-film/SKILL.md`. **Batch:** D-057 (root cause + skill placement). **Output:** semantic still rebuild + skill § *Sourcing stills* + PROCESS link. No FMP.

**Evidence pack (as-of 2026-12-11):** (1) Principal: Navigation script/voice good; images meaningless / same. (2) Eight distinct `src` paths and `beatPhotoFilmReuseGaps` pass — intake green (cycle 24). (3) MD5: 5/8 navigation JPGs byte-identical to cold-chain (`boda-boda`, `vaccine-fridge`, `truck-dirt-road`, `flooded-bridge`, `temperature-logger`); `sunday-empty-street` duplicated `modus-sunday-street`. (4) Remaining beats used unrelated stock (Lake Zurich driver, park bench) with “stand-in” captions only. (5) `navigationOverviewFilmGaps` tests substring presence in credits+lines aggregate, not per-beat image semantics. (6) Coach/cold-chain good examples: honest credits + scene match (D-055 cold-chain). (7) `CASE_PORT_TEMPLATE` Wave 4 already points at `case-story-film` skill. (8) `npm run test:desk` navigation block asserts file presence, not MD5 cross-case.

**Q1 — Root cause:** Mechanical D-055 compliance without per-beat Commons brief; copy-paste from cold-chain placeholders; graders lack semantic/cross-case checks.

**Q2 — Skill placement:** **A** new `.cursor/skills/case-film-images/SKILL.md`. **B** expand `case-story-film` § sourcing. **C** both (skill section + PROCESS link).

**R1a (integrity):** modified C · red_flag no · moderate · 5 — One canonical workflow in project skill; PROCESS §3 step 4 must cite it; separate skill risks drift with home duplicate.

**R1b (scope):** B · red_flag no · moderate · 4 — New skill file is extra surface; extend existing `case-story-film` description already mentions Wikimedia.

**R1c (sequencing):** modified C · red_flag no · moderate · 4 — Add § to project skill first; home skill gets pointer line; rebuild navigation stills same cycle.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-11) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-057 | Navigation meaningless images (cause) + film-image skill placement (A / B / C) | Standard; moderate; reversible assets + docs | modified C / B / modified C. No red flag. Moderate / moderate / moderate. Confidence 5 / 4 / 4 | Moderate, 2/3 modified C (same bar): decide | **Root cause:** D-055 path/reuse gates without semantic or cross-case MD5 audit. **Pick modified C:** expand project `.cursor/skills/case-story-film/SKILL.md` § *Sourcing stills* (beat brief → Commons → license → curl → wire → generated → optional Gemini stub); link in `PROCESS.md`; home skill pointer only. Reject A (duplicate skill). | Principal complaint matches pack 1–4; bar stays one skill + process link. | Pack 1–8; R1a R1b R1c; navigation rebuild | Revert images + skill section; restore prior navigationFilm credits | decided; built |

## Surrogate run 2026-12-11, concurrent case port concurrency

**Plan:** Type scope/process + coding capacity; size **moderate** (documented caps, reversible); tier **Standard** (repo process docs, tests, media footprint; no market data). **Deciding facts:** whether post-D-051/D-056/D-057 process supports five **deep** ports; how MB2-09 / D-042 primary cycle interacts with parallel scaffolds; Wave 4 film/audio/principal sign-off load. **Rater context:** `STATE.md` cycle 25; `PROCESS.md` §3; `DOCTRINE.md` MB2-09/MB2-14; `PROGRESS_WAVES.md`; `CASE_PORT_TEMPLATE.md` Wave 4; `shippedCases.ts` + `desk.test.ts` MB2-14 block; D-055/D-057 outcomes; `scripts/narrate-*.mjs` ElevenLabs timeout; `.cursor/skills/case-story-film/SKILL.md` § Sourcing stills. **Batch:** D-058 only. **Output:** log row + PROCESS §7 + PROGRESS_WAVES note. No FMP.

**Evidence pack (as-of 2026-12-11):** (1) Process stack adopted: D-046 modified B (three layers + wave factory), D-051 lifecycle + MB2-12, D-056 MB2-14 machine intake before sign-off, D-057 semantic stills workflow in `case-story-film` skill. (2) **4** shipped + **3** `PORT_IN_PROGRESS` (codebreaker, cold-chain, navigation); `shipped-cases.test.js` locks count 3. (3) All seven target cases at machine intake **9/9** after D-056; Wave **5** + human sign-off still open on the trio (`STATE.md` cycle 25). (4) **MB2-09** / D-037: one **named** case per intake cycle for rebuild return; D-042 principal **modified A** — one-case-per-cycle intake + per-case ops gate before assign. (5) Cycles 23–25 already ran **three** parallel Wave 3–4 tracks; navigation shipped mechanical D-055 then failed principal semantics until D-057 (cross-case MD5 reuse). (6) Wave 4 media per port (repo): ~8–9 mp3s (~1.2–2.0 MB audio), ~1.1–4.4 MB images; template requires **git commit** of `public/audio/` and `public/images/` (untracked mp3 → silent Story). (7) ElevenLabs `narrate-*.mjs`: sequential clips, **300 s** websocket timeout per clip (`scripts/narrate-cold-chain.mjs`). (8) `desk.test.ts` machine-intake describe loops **all** `SHIPPED_CASES ∪ PORT_IN_PROGRESS` — more deep ports extend CI and fix surface. (9) Phase 3 backlog lists five+ corpus ids (airplane-manufacturer, electoral-college, …) — breadth queued, not yet scaffolded. (10) Principal review bandwidth: MB2-14 gates sign-off per case; three Wave 5 candidates already queue desk walks.

**Question:** Should we raise concurrent ports to **five at a time** now that process is tighter? **A** Stay **≤3** concurrent deep ports (current implicit cap). **B** **5** concurrent Wave 4+ ports with the same wave factory. **C** **Phased:** up to **5** at Waves **0–2** scaffold, **≤3** at Waves **3–4** (film/audio/model). **D** Other — raters may propose modified caps.

**R1a (integrity):** pick: modified C · red_flag: no · materiality: moderate · confidence: 4 — **B** risks repeating D-055/D-057 failure mode (parallel Wave 4 without per-beat sourcing discipline). **A** is safe but underuses Wave 0–1 factory for Phase 3 breadth. **modified C** caps deep work at 3 while allowing five honest scaffolds; keeps MB2-09 primary return and MB2-14 sign-off queue manageable. sources: pack 1–5, 8–10.

**R1b (scope / goal):** pick: modified C · red_flag: no · materiality: moderate · confidence: 4 — Hero_gap needs branch ships, not five simultaneous film grades. Wave 0–2 parallelism advances backlog without five ElevenLabs + Commons sourcing pipelines at once. Reject **B** as overbuilding throughput before Wave 5 clears the current trio. sources: pack 2, 4, 6, 9–10.

**R1c (sequencing / build):** pick: modified C · red_flag: no · materiality: moderate · confidence: 5 — Narration scripts run clips sequentially with 300 s timeout each; five Wave 4 ports multiply asset commits and `test:desk` intake asserts. Document caps in PROCESS §7; start Phase 3 scaffolds only after at least one in-flight port hits Wave 5 or hold at three deep. sources: pack 6–8.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-11) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-058 | Concurrent case ports: 3 deep vs 5 deep vs phased scaffold/deep (A / B / C) | Standard; moderate process + capacity | modified C / modified C / modified C. No red flag. Moderate / moderate / moderate. Confidence 4 / 4 / 5 | Moderate, unanimous modified C: decide | **Pick modified C (phased).** Document in **PROCESS.md §7** + **PROGRESS_WAVES** header: max **5** `PORT_IN_PROGRESS` at Waves **0–2**, max **3** at Waves **3–4+**; keep MB2-09 one named primary per cycle for fix/UAT return; do not add a fourth deep port until one of three finishes Wave 5 or rolls back. Reject **B** (five Wave 4+). **A** remains the deep-work floor, not the scaffold ceiling. | Process gates (D-056/D-057) fixed quality problems exposed at three parallel deep tracks; five deep would widen film, media commit, narrate, and principal sign-off load without new automation. Phased cap matches Phase 2 branch strategy and Phase 3 breadth. | Pack 1–10; R1a R1b R1c | Delete PROCESS §7; remove PROGRESS_WAVES concurrency note | decided; docs updated |

## Principal decision 2026-12-11, curriculum map acceptance

| ID | Question | Tier / reason | Votes | Bar applied | Action | Rationale | Sources | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-052 | Curriculum map scope | Principal decision | Principal: accept current map | n/a | **Ship guide curriculum map as good enough for now.** v2 items in `CURRICULUM_MAP_V1_STATUS.md` stand; **v3** (Khan URLs, guide UAT, lazy payload) is backlog, not a blocker for build or deploy. | Principal message 2026-12-11: good with current curriculum map. | D-052 surrogate 2026-12-10; status doc v2 | Reopen only if guide workflow fails in production | decided by principal |

## Surrogate run 2026-12-11, cloud-only residency (GitHub + Vercel)

**Plan:** Type scope/process + material **hosting** architecture; size **moderate** for decision, **material** for desk-on-serverless if chosen this cycle — tier **Standard** (D-053/D-043 already fix learner SoR; this run is deploy target, not re-litigating Neon). **Deciding facts:** what breaks on Vercel today; whether cloud goal implies one blob DB vs layered stores; Mac-only `DEFAULT_CASES` / `MATH_BUILDER_*` env. **Rater context:** `server/casePage.js` L6–24, `server/corpus.js`, `server/deskStore.js`, `server/app.js` submit export, `decisions/DATA_RECORDS.md`, `PLATFORM_PLAN.md` §6 desk/content sync, `api/index.js`, `vercel.json`. **Output:** D-059 log, `DATA_RECORDS.md` cloud section. **Batch:** D-059 only. No FMP. No secrets.

**Evidence pack (as-of 2026-12-11):** (1) Principal: eventually **all** resident in cloud, no desktop; build locally, push GitHub + Vercel. (2) Already cloud-native: Clerk, Neon (`db.js`), OpenRouter Coach, static Vite build, Express on Vercel serverless (`api/index.js`). (3) **Not** cloud-durable today: `desk-drafts/`, `desk-reviews/` (local git + `deskStore.js` fs); `MATH_BUILDER_READMODEL` / `MATH_BUILDER_CASES` default Mac path in `casePage.js` L6 if env unset — Vercel preview empty corpus (`corpusAvailable` false). (4) Shipped Hero cases in `src/data` + React routes **are** in deploy artifact — no desktop needed for students. (5) D-053: learner writes Neon; browser cache not SoR; fs submit mirror off on Vercel unless `SUBMISSION_EXPORT=1`. (6) D-015: library still not written from 2.0 — cloud corpus is **read-only import**, not Neon duplication. (7) `tests/fixtures/curriculum-readmodel` proves API can load bundled JSON without Mac path. (8) PLATFORM_PLAN §6 already flags desk blob + content sync gaps.

**Question:** Given cloud-only target, how should we evolve storage vs D-053? **A** **Cloud-native layering (modified):** keep D-053 record classes; production = Neon + in-repo React + **bundled readmodel snapshot** (git submodule, `content/readmodel`, or CI sync); migrate **desk** mutable files to Blob or Neon in a later track; local Mac paths dev-only. **B** **Monolith Neon:** corpus metadata + desk JSON in Postgres. **C** **Desktop-dependent:** keep absolute paths; Vercel needs manual NAS mount (rejected for “no desktop”).

**R1a (integrity):** modified A · red_flag yes (desk fs on serverless is data loss if authors use hosted API without git) · moderate · 5 — D-053 stays correct; cloud **forbids** treating repo fs as production SoR for desk/submit. Bundled readmodel avoids silent empty suggest/curriculum on Vercel. Reject B (library/class conflation). sources: 1–8.

**R1b (scope):** modified A · red_flag no · moderate · 4 — B is overbuild; C contradicts principal. Ship Heroes now via git; defer desk blob to Track D, not blocking Wave 5. sources: 1, 4, 6.

**R1c (sequencing):** modified A · red_flag no · moderate · 5 — Next enablers: Vercel env + readmodel in repo; remove reliance on `DEFAULT_CASES` in prod; desk blob after Wave 5 or parallel author track. sources: 3, 7, 8.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-11) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-059 | Cloud-only residency vs D-053 split | Standard; deploy architecture (learner SoR unchanged) | modified A / modified A / modified A. R1a red_flag on hosted desk fs (mitigate in Track D, not blocking decide). Moderate ×3. Confidence 5 / 4 / 5 | Moderate, unanimous modified A: decide | **Pick modified A.** **D-053 stands** — cloud makes Neon + deploy artifact **more** important, not less. Add cloud deployment rules to `DATA_RECORDS.md`: (1) production learner SoR = Neon only; (2) corpus/readmodel = versioned import in git or object store, env path for dev; (3) desk drafts/reviews = git in dev, **Blob/Neon before hosted author reliance**; (4) no Mac `DEFAULT_CASES` in production — require env or skip legacy HTML reader. Reject B/C. | Principal goal aligns with Track A+D already sketched; dual-write library into Neon still forbidden. | Pack 1–8; R1a R1b R1c | Remove DATA_RECORDS cloud section | decided |

## Surrogate run 2026-12-11, feedback & assessment vision (batch D-060–D-062)

**Plan:** Type scope/process + coding architecture; size **moderate** per question, **material** for student-visible grading policy; tier **Standard** (repo + PRD evidence, D-043 SoR already principal-decided). **Deciding facts:** what Neon already stores; Track C gap; PRD R3 calibration bar; Profile UI today. **Rater context:** `decisions/PLATFORM_PLAN.md` §3–5, `server/db.js`, `server/app.js` guide/confirm, `src/pages/Profile.tsx`, PRD R3/R5/R6, STATE cycle 25 Track C. **Output:** `decisions/FEEDBACK_ASSESSMENT_SPEC.md`, log rows, STATE cycle 26 preplan. **Batch:** three questions. No FMP. No secrets.

**Evidence pack (as-of 2026-12-11):** (1) D-043 Neon sole learner SoR; corpus read-only. (2) Track A done; Track C R3 beyond confirm stub not built. (3) PRD R3 calibration before student AI grades; R5 five profile elements; guide needs strengths/focus per skill. (4) Profile: stats/interests only. (5) db assignments outcome/provisional_feedback; no insights column. (6) Guide confirm minimal outcome + placeholder provisional. (7) suggest + reviewed_by_guide (D-045). (8) RUBRIC PROPOSED in UI. (9) Wave 5 ports in flight; Track C in STATE. (10) MB2: no uncalibrated Hero grades.

**Q1 — North-star (A guide-first / B Hero narrative / C journey unit):**

**R1a:** C · no · material · 4 — Stops 5–9 + unlock tiers prevent leakage; A omits profile/suggest path. **R1b:** A · no · material · 4 — Guide-first matches Track C stub and reversibility. **R1c:** C · (red_flag not stated) · (material implied) · — journey unit + defer Hero until confirm/calibration; pairs with D-062.

**Bar:** Moderate split (A vs C) without red flag → surrogate **modified C**: journey unit **with tier 0–1 guide-first** (A’s constraint inside C).

**Q2 — Insights architecture (A column / B derived / C hybrid cache):**

**R1a/R1b/R1c:** B / B / B. No red flag. Moderate. Confidence 4.

**Bar:** Moderate unanimous → decide **B**.

**Q3 — Program entry (A Track C doc / B named phase / C defer Hero UI):**

**R1a:** C modified (guide pipeline now; defer Hero rubric/careers; event stats OK if non-rubric). **R1b:** C. **R1c:** C modified (same).

**Bar:** Moderate/material unanimous modified C → decide **modified C** + **FEEDBACK_ASSESSMENT_SPEC.md** (absorbs A’s documentation need; reject separate phase rename B).

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-11) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-060 | North-star for feedback & assessment | Standard; material student-trust stakes | C / A / C. No red flag. Material / material / material. Confidence 4 / 4 / — | Moderate split: surrogate modified C | **Pick modified C.** PRD stops **5–9** as one unit with **unlock tiers T0–T5** (see spec §2). Tier 1 guide-only provisional rubric; Hero rubric narrative at T2 after confirm; careers at T4 after N≥2 reviewed + reviewed SA. | Merges R1b guide-first with R1c end-to-end path; avoids shipping Hero “assessment” before confirm. | Pack 1–10; R1a R1b R1c | Delete spec §2 tiers | decided |
| D-061 | Where strengths/focus/careers live | Standard; moderate architecture | B / B / B. No red flag. Moderate ×3. Confidence 4 | Moderate unanimous: decide | **Pick B.** Derived `buildLearnerInsights` from assignments.outcome, events, submissions, self_assessment + readmodel; no `learner_insights` SoR column in v1. | Single write path on confirm; reject cache drift (C) and duplicate SoR (A). | Pack 1, 5–7; raters | Remove learnerInsights module | decided |
| D-062 | Sequencing entry for assessment work | Standard; material policy deferral | modified C / C / modified C. No red flag. Material / material / material. Confidence 4 | Unanimous modified C: decide | **Pick modified C.** Build **Cycle A** guide provisional rubric + richer confirm first; defer Hero T4 and student-visible AI until calibration; document cycles A–F in **FEEDBACK_ASSESSMENT_SPEC.md** under Track C (no new phase gate name). | Matches STATE Track C stub; PRD R3 bar; Wave 5 not blocked. | Pack 2–4, 9–10; raters | Revert to stub-only confirm | decided |

## Surrogate run 2026-12-11, D-059 implementation plan (batch D-063–D-064)

**Plan:** Type scope/process + coding/build; size **moderate** (plan + Cloud-1 code reversible); tier **Standard**. **Deciding facts:** readmodel size (~670 KiB core JSON 2026-12-11 sync); gaps in corpus/casePage/health/desk; Wave 5 parallel ok per D-058. **Rater context:** `decisions/DATA_RECORDS.md`, D-059, `server/corpus.js`, `deskStore.js`, `tests/fixtures/curriculum-readmodel`, du readmodel. **Output:** `CLOUD_DEPLOY_PLAN.md`, Cloud-1 code, log. **Batch:** D-063 sequencing, D-064 desk on Vercel. No FMP.

**Evidence pack (as-of 2026-12-11):** (1) D-059 modified A decided. (2) No `content/readmodel` before this run. (3) Core JSON ~960 KiB / 670 KiB copied (5 files). (4) `desk-drafts` gitignored — cloud authors must commit or use DB. (5) `api/health` lacked corpus. (6) `casePage.js` Mac default. (7) Tests: fixture + curriculum-map pass pattern. (8) Principal asked implement + agile plan.

**Q1 — Sequencing (A three-track phased / B block Wave 5 / C deploy without readmodel bundle):**

**R1a:** modified A · no · moderate · 5 — C risks empty guide surface; B delays ships unnecessarily. **R1b:** modified A · no · moderate · 4 — smallest path to Vercel Heroes+guide. **R1c:** modified A · no · moderate · 5 — Cloud-1 then env/UAT then desk.

**Q2 — Desk on Vercel before Neon blob (A Neon now / B Blob / C defer git-only + 503 guard):**

**R1a:** modified C · red_flag yes until guard · moderate · 4 — fs POST on Vercel is lossy; C + planned Neon (Track 3). **R1b:** C · no · moderate · 4 — authors use git today. **R1c:** modified C · no · moderate · 5 — Neon desk tables after Cloud-2; recommend **Neon JSONB over Blob** when built.

| ID | Question | Tier / reason | Votes | Bar applied | Action | Rationale | Sources | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-063 | D-059 implementation sequencing | Standard; moderate | modified A / modified A / modified A. Moderate ×3. Conf 5/4/5 | Unanimous: decide | **Three tracks** in `decisions/CLOUD_DEPLOY_PLAN.md` (Cloud-1/2/3); cycles 26–28; parallel Wave 5. **Cloud-1 built:** bundled readmodel path, sync script, health fields, Vercel `caseLibraryRoot` guard, tests. | Executable plan + first track delivery. | Pack 1–8; raters | Revert CLOUD_DEPLOY_PLAN + Cloud-1 | decided; Cloud-1 built |
| D-064 | Desk persistence on serverless until Track 3 | Standard; moderate | modified C / C / modified C. R1a red_flag mitigated in Track 3 step 1 (503 guard — planned cycle 28) | Unanimous modified C: decide | **Defer** hosted desk SoR to **Cloud-3**; **git + local** workflow now; implement **Neon JSONB** for drafts/reviews when Track 3 starts (not Vercel Blob unless size forces). Add **503 guard** on desk POST when `VERCEL` && !`DESK_FS_OK` in Cloud-3 step 1. | Avoid dual vendor; integrity until migration. | Pack 4; raters | Use Blob instead | decided |

## Surrogate run 2026-12-11, cycle 28 primary build (D-065)

**Plan:** Type scope/process + coding; size **moderate**; tier **Standard**. **Deciding facts:** Cycle A done (c27); trio Wave 5 open; shippedCases still 4; Cloud-2 UAT unchecked; MB2-09 primary name. **Rater context:** `STATE.md` c27/c28, `server/shippedCases.js`, `PROGRESS_WAVES.md` Wave 5, `FEEDBACK_ASSESSMENT_SPEC.md` §5–7, `CLOUD_DEPLOY_UAT.md`, `CASE_PORT_BACKLOG.md`. **Output:** D-065 log + STATE pointer. **Batch:** one question. No FMP.

**Evidence pack (as-of 2026-12-11 evening):** (1) c27 closed submit on codebreaker/cold-chain/navigation + Cycle A grader/guide draft. (2) Trio machine intake green; **not** in `shippedCases`. (3) MB2-09 / D-037 one named primary per cycle — Wave 5 return. (4) D-058: Wave 0–2 scaffolds parallel only; robotics **after** trio ship in backlog text. (5) Cycle B next in assessment spec; T2 = confirmed `outcome` only. (6) Cloud-2 checklist 8 steps open — manual on Vercel. (7) MB2-14 principal sign-off before honest ship label. (8) Four shipped cases = Cycle B test audience. (9) D-063 parallel tracks OK. (10) Port media commit hygiene noted in STATE.

**Q — Cycle 28 primary (A Wave 5 ship codebreaker / B Cycle B Hero T2 / C Cloud-2 UAT / D robotics scaffold primary):**

**R1a:** A · red_flag yes (no shippedCases before principal) · moderate · 4. **R1b:** B · no · moderate · 4. **R1c:** modified A · red_flag yes (principal timing) · moderate · 4 — eng prep + sign-off gate; parallel Cloud-2 + Cycle B secondary.

**Bar:** Moderate split + red_flag on premature ship → surrogate **modified A + B** (ordered).

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources (as-of 2026-12-11) | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-065 | Cycle 28 primary build slice | Standard; moderate | A / B / modified A. Red flags on ship-without-sign-off. Moderate ×3. Conf 4 | Split + red_flag: surrogate modified A+B | **Named return (MB2-09):** **codebreaker Wave 5** — engineering checklist: live Neon submit UAT, commit port assets, `test:desk` green, ops/catalog **ready**; add to `shippedCases` + drop `PORT_IN_PROGRESS` **only after** principal desk sign-off. **Main agent code slice (parallel):** **Track C Cycle B** — Hero T2 confirmed-feedback UI on 4 shipped cases. **Parallel validation:** Cloud-2 [`CLOUD_DEPLOY_UAT.md`](./CLOUD_DEPLOY_UAT.md) (principal). **Reject D** as primary. Secondary Wave 5: cold-chain/navigation after codebreaker flip. | Principal gates ship flip; agent work shouldn’t idle — Cycle B closes assessment loop for live cases while trio awaits sign-off. | Pack 1–10; R1a R1b R1c | Rescope cycle | decided |

## Surrogate run 2026-12-11, cycle 28 primary build slice

**Plan:** Type scope/process + sequencing; size **moderate**; tier **Standard** (STATE, D-058/D-062/D-063, FEEDBACK §7, CLOUD_DEPLOY_PLAN, PROGRESS_WAVES, MB2-09/14). **Deciding facts:** what is code-complete vs principal-gated; Cycle A done; trio submit wired but not in `shippedCases`; staged assets uncommitted; Cloud-2 UAT manual. **Output:** D-065 log + STATE pointer. **Batch:** D-065 only.

**Evidence pack (as-of 2026-12-11):** (1) Cycle A complete (grader, guide grade, K1–K6 confirm). (2) D-062: Cycle B Hero T2 is next in Track C sequence. (3) Wave 5 submit wired for codebreaker/cold-chain/navigation; **assign** still requires `shippedCases` + principal sign-off (MB2-14, STATE). (4) Machine intake 9/9 on trio; ship blocked on human ladder/sign-off not agent code. (5) Cloud-2 `verify:deploy` built; **CLOUD_DEPLOY_UAT** checklist open — principal/preview session. (6) D-058: may open ≤2 new ports at Waves 0–2 but trio at Wave 5 — breadth vs ship tension. (7) Staged media not committed (STATE) — deploy clone risk. (8) Cloud-3 desk Neon partially started (503 guard); full store not next product milestone. (9) R5 consent not started — gates external children not Cycle B. (10) Acton/Coach sign-off open — principal REVIEW not build.

**Question:** Cycle 28 **primary** build? **A** Track C **Cycle B** only (Hero T2 confirmed feedback). **B** Wave 5 **ship** (add case to `shippedCases`) as primary. **C** New backlog port scaffold (`robotics-engineer` etc.). **D** **Modified parallel:** Cycle B primary + Wave 5 **readiness** (commit staged assets, optional API test for submit outcome on assignments); defer `shippedCases` until principal desk yes; defer new ports until one trio ship.

**R1a:** modified D · no · moderate · 5 — B without principal sign-off violates MB2-14; Hero T2 must read `outcome` not `provisional_feedback` (D-060 T2). sources 2,3,10.

**R1b:** modified D · no · moderate · 4 — Cycle B closes guide→hero loop from Cycle A; C dilutes Wave 5; asset commit is deploy hygiene. sources 1,6,7.

**R1c:** modified D · no · moderate · 5 — D-062 order; Cloud-2 UAT parallel principal; Cloud-3 Neon desk after Cycle B or after preview live. sources 2,5,8.

| ID | Question | Tier / reason | Votes | Bar applied | Action | Rationale | Sources | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-065 | Cycle 28 primary build slice | Standard; moderate sequencing | modified D / modified D / modified D. Moderate ×3. Conf 5/4/5 | Unanimous modified D: decide | **Build Cycle B first** (Hero view of confirmed `outcome` + `guide_note`; tier-gated T2). **Same cycle hygiene:** commit staged port media + readmodel if needed; optional automated submit→confirm→Hero smoke test. **Principal parallel (not primary build):** CLOUD_DEPLOY_UAT + desk sign-off for one case (codebreaker primary per backlog) → then ops adds `shippedCases`. **Defer:** new port scaffolds (C) until one trio ships; Cloud-3 Neon desk to following cycle; R5 until pilot gate. | Maximizes shipped learning loop without faking sign-off; follows D-062/D-063 parallel discipline. | Pack 1–10; R1a R1b R1c | Reorder in STATE only | decided |

| ID | Question | Tier / reason | Votes | Bar applied | Action | Rationale | Sources | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-066 | Wave 5 ship codebreaker + cold-chain + navigation | Principal directive (cycle 27); no surrogate | — | Principal verbal | **Ship all three:** add to `shippedCases` + `studentSubmit: true`; clear `PORT_IN_PROGRESS`; remove student port banners; guide assign via existing `isShippedCaseId` gate. Do **not** fake Verified classroom or library P7 in ladder data. | Machine intake 9/9 green on trio; submit wired c27; principal signed off Wave 5 — treat like the prior four hero cases. | STATE c27; `shippedCases.js`; principal 2026-12-11 | Remove trio from `shippedCases` | decided; built |

| ID | Question | Tier / reason | Votes | Bar applied | Action | Rationale | Sources | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-069 | Six-case port ship sprint (scaffold 5 + ship all in-flight) | Principal directive; supersedes D-058 WIP cap for this sprint | — | Principal verbal | **Phase A:** add airplane-manufacturer, electoral-college, gerrymandering, family-trip, wildfire to `PORT_IN_PROGRESS` with Wave **0–2** shells (robotics pattern). **Phase B:** drive each to Wave 5 only when `machineIntakeGapCount === 0` (MB2-14). **Do not** add to `shippedCases` with intake gaps. Report honest blockers per case when full ship not achievable in one run. | Principal ordered maximize progress toward 13 shipped; D-015 forbids corpus writes; Wave 4 media (mp3/film/UAT) is the binding constraint on ship-all. | Principal 2026-12-11; PORT_RUNBOOK; CASE_PORT_TEMPLATE | Remove scaffolds from `PORT_IN_PROGRESS` | decided; Phase A built |

## Surrogate run 2026-12-11, Wave 5 six-port ship gate (D-070)

**Plan:** Type scope/process + coding; size **moderate** (ops gate, reversible registry edit); tier **Standard**. **Deciding facts:** whether principal desk sign-off is required before `shippedCases` (MB2-14, D-065/D-066); whether machine QA green alone satisfies “do them all”; whether a pilot-assign flag exists without shipping. **Rater context:** `DOCTRINE.md` MB2-14, `PORT_RUNBOOK.md` W5 lane, `shippedCases.ts`, `npm run test:desk`, browser UAT 2026-12-11 on six `PORT_IN_PROGRESS` routes + desk sign-off UI. **Batch:** D-070 only. **Output:** log row; no `shippedCases` edit without principal. No FMP.

**Evidence pack (as-of 2026-12-11 night):** (1) **7** cases in `shippedCases`; **6** in `PORT_IN_PROGRESS` (robotics-engineer … wildfire). (2) `npm run test:desk` green — **71** desk + **38** node tests; `machineIntakeGapCount === 0` for all six. (3) Browser UAT (signed-in dev): Story play, Twist reveal + “Play the twist”, Submit tab + “Submit to guide” on all six `/case/{id}`; desk `/desk/library/robotics-engineer` shows sign-off UI **not** blocked by machine intake. (4) D-065 red-flagged ship without principal sign-off; D-066 trio flipped only after principal verbal Wave 5. (5) MB2-14 blocks sign-off until machine green — does **not** auto-ship. (6) No separate “pilot assignable” flag in repo — assign uses `isShippedCaseId` only. (7) Backlog order: robotics-engineer first (`PORT_BACKLOG_NEXT_QUEUE_IDS`). (8) User intent “do them all” = build + QA complete; conflicts with honest ship without desk yes. (9) Library ladder GAP rows (P7/pipeline) remain on desk — not machine intake blockers. (10) Live Neon submit click not exercised this run (smoke UI only).

**R1a (integrity):** pick: **B** · red_flag: **yes** (if A) · materiality: moderate · confidence: 5 — **A** would mirror D-066 without principal yes and violate MB2-14 doctrine. Machine green enables sign-off UI only. sources: pack 2,4,5.

**R1b (scope/goals):** pick: **B** · red_flag: no · materiality: moderate · confidence: 4 — QA + machine green meets “done” for engineering; Hero assign requires registry flip principal controls. **C** needs new surface not in codebase. sources: pack 1,6,8.

**R1c (sequencing):** pick: **B** · red_flag: no · materiality: moderate · confidence: 5 — Ship **one-by-one** in backlog order after desk sign-off (robotics-engineer first), same pattern as codebreaker→cold-chain→navigation. sources: pack 7,4.

| ID | Question | Tier / reason | Votes (R1a / R1b / R1c) | Bar applied | Action | Rationale | Sources | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-070 | Wave 5: add all six `PORT_IN_PROGRESS` to `shippedCases` now vs one-by-one after principal sign-off vs pilot flag only | Standard; moderate; reversible registry | B / B / B. R1a red_flag on A only. Moderate ×3. Conf 5/4/5 | Moderate, unanimous: decide | **Pick B.** Complete machine + browser QA; **do not** add to `shippedCases` until principal desk sign-off per case (start **robotics-engineer**). Reject **A** (no principal yes). Reject **C** (no pilot flag — would be new product decision). Agent may prep Wave 5 flip checklist per case after each yes. | Aligns user “all six” with D-069 Phase B and D-065/D-066 ship discipline. | Pack 1–10; R1a R1b R1c | Add to `shippedCases` after principal sign-off per D-066 pattern | decided |

## Principal override — Wave 5 parallel ship (D-071)

**Plan:** Principal/user explicit override of D-070 wait state; tier Standard; reversible registry edit. **Deciding facts:** machine intake green on all six; browser UAT PASS cycle 29; user mandate parallel ship for catalog visibility. **Output:** D-071 log + `shippedCases` flip for all six + docs/tests.

| ID | Question | Tier / reason | Votes | Bar applied | Action | Rationale | Sources | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-071 | Parallel Wave 5 ship of six `PORT_IN_PROGRESS` cases (override D-070 wait) | Principal/user directive; moderate; reversible | — | Principal override | **Ship all six** (`robotics-engineer`, `airplane-manufacturer`, `electoral-college`, `gerrymandering`, `family-trip`, `wildfire`): add to `shippedCases` + `cases.ts` catalog; clear `PORT_IN_PROGRESS`; remove MB2-12 student banners; update backlog docs/tests. `syncShippedAssignments` assigns on next state load. | D-070 required desk sign-off one-by-one; principal/user directed immediate ship after machine + browser QA green — same pattern as D-066 trio. | D-070; D-066; cycle 29 UAT; user mandate 2026-12-11 | Remove six from `shippedCases` | decided; built |

## Surrogate run 2026-12-11 — desk intake red vs shipped registry (D-072, D-073)

**Plan:** Type scope/process + coding; size **moderate** (registry + UI + assign gate; reversible); tier **Standard**. **Deciding facts:** whether mp3s missing or desk UI diverged from `machineIntake.ts`; whether to revert D-071 six from `shippedCases`; whether port queue label can stay registry-only. **Rater context:** `FormatAndChapters.tsx` (scaffold `beats=0`), `machineIntake.ts`, `listStoryAudio`, D-070/D-071/MB2-14, `portBacklog.ts`, `npm run test:desk` MB2-14 block. **Batch:** D-072 + D-073. **Output:** code + docs; no registry revert when assets green. No FMP.

**Evidence pack (as-of 2026-12-11 night, cycle 30):** (1) `public/audio/robotics-engineer/` has `overview-0`…`overview-4` + `twist-0` on disk. (2) `listStoryAudio` + `machineIntakeGapCount("robotics-engineer", clips)` → **0** gaps in `tests/desk.test.ts` (all **13** cases green when audio present). (3) Desk UI `FormatAndChapters` used `isPortWaveScaffoldCaseId` → **`beats=0`**, `expectedClips` → **[]**, presentation hardcoded **gap** — false red while tests/server POST reviews used `machineIntake.ts`. (4) `portBacklogStatus` returned **Shipped** from `shippedCases` only; `PORT_QUEUE_META.machineQa: Green` static for six Wave 5 ids. (5) D-070 unanimous **B** (no registry flip without principal sign-off); D-071 principal override added six anyway. (6) `principalSignOffAllowed(0)` true but user had not signed off — separate from machine intake. (7) `assignCase` / `syncShippedAssignments` keyed on `isShippedCaseId` only (no intake check). (8) User intent: close gaps **and** fix process honesty.

**Question D-072:** Failed desk intake display + no sign-off — **A** revert six from `shippedCases` · **B** keep registry, mark not assignable until green · **C** fix intake detection first, tighten ship/assign when `machineIntakeGapCount===0`.

**R1a (integrity):** pick: **modified C** · red_flag: no · moderate · 5 — Root cause is UI drift, not missing corpus; revert A punishes correct `machineIntake` tests; require port queue + desk UI use same module. sources: pack 1–3.

**R1b (scope):** pick: **modified C** · no · moderate · 4 — Delivers user “fix gaps + process” without undoing D-071 catalog visibility; **B** alone leaves false desk red. sources: pack 8.

**R1c (sequencing):** pick: **C** · no · moderate · 5 — Fix `FormatAndChapters` + port status first; optional assign gate second (D-073). sources: pack 7, 3.

| ID | Question | Tier / votes | Bar | Action | Rationale | Reverse |
|---|---|---|---|---|---|---|
| D-072 | Registry vs desk intake honesty after D-071 | Standard; modified C / modified C / C | Moderate unanimous | **Pick modified C.** Point desk intake UI at `machineIntakeRows` + `/api/desk/story-audio`; split port queue **Shipped** vs **In registry** from live gap counts; **do not** revert six while on-disk audio passes tests. Principal sign-off remains optional per D-071, separate from machine gate. | False “0 of 0” was detection bug; assets not absent. | Revert `FormatAndChapters` refactor |
| D-073 | Guide assign when `shippedCases` but intake gaps | Standard; modified C / B / modified C | Moderate 3/3 hybrid | **Pick modified C.** Add `caseAssignGate.js`: `assignCase` + `syncShippedAssignments` skip/throw when `machineIntakeGapCount > 0`. Port queue fetches `GET /api/desk/port-intake-gaps`. | Aligns assign with MB2-14 evidence on disk; registry can list ahead of assign. | Remove gate; registry-only assign |

**Outcome:** built pending `npm run test:desk` green.

## Cycle B Hero feedback (D-075) — 2026-12-19

**Question:** Where to persist notebook-in-progress feedback and how Heroes see T2 after guide confirm without leaking T1?

**Evidence:** FEEDBACK_ASSESSMENT_SPEC §5.2 `case_progress` / `assignments.outcome`; D-065 Cycle B primary; existing `learnerPathway.publicOutcome`; Wave 5 cases share `*Work.tsx` submit pattern.

**Action (engineering — no surrogate raters this slice):** Merge `case_progress.payload` on PATCH; autosave `notebook_draft` from notebook tabs; `GET /api/student/case/:caseId/feedback` for hero-safe assignment state; shared `CaseSubmitPanel` + `NotebookWorkflowBar`. Provisional feedback remains guide-only.

| ID | Question | Outcome |
|---|---|---|
| D-075 | Notebook workflow + Hero T2 submit surface | **Built** — see `decisions/CYCLE_B_HERO_FEEDBACK.md` |

## Next-wave curriculum balance (D-074) — 2026-12-12

**Plan:** Type scope/process; size moderate (reversible scaffolds); tier Standard. **Deciding facts:** remaining hero_gap cases per branch; Phase 4 named ids; D-058 Wave 0–2 cap of 5. **Output:** recommendation + Wave 0–2 scaffolds, not shippedCases. **Rater votes:** not run (not found). Do not treat this row as a three-rater decision.

**Evidence (as-of 2026-12-12):** (1) Current 13 registry ids cover prob-stats (10), discrete (10), algebra-1 (11), pre-algebra (9). (2) Starved/thin remaining gaps: calculus (cold-chain only; gaps nuclear-waste, payroll, payroll-2-0), precalc (bathroom-problems, carpenter, house-plans), linear-algebra (cinema, foreign-travel, travel-planner), number-theory (foreign-travel, travel-planner), algebra-2 (7 gaps including payroll cases and nuclear-waste). (3) Phase 4 names archery-camp, baseball-lineup, college-admissions, urban-planner sit mainly on already-covered branches. (4) payroll-2-0 is both a Phase 4 name and a calculus gap.

| ID | Question | Tier / reason | Votes | Bar applied | Action | Rationale | Sources | Reverse by | Outcome |
|---|---|---|---|---|---|---|---|---|---|
| D-074 | Next scaffold wave: Phase 4 prob-stats names vs starved-branch balance picks | Standard; moderate; reversible | not run | Incomplete without raters; recommendation only | Recommend and scaffold **payroll-2-0**, **nuclear-waste**, **house-plans**, **travel-planner**, **cinema** as Wave 0–2 `PORT_IN_PROGRESS`. Do not add to `shippedCases`. Keep original Phase 4 names queued. | Balance remaining hero gaps on calculus, precalc, linear algebra, and number theory rather than deepening already-covered prob-stats. | CASE_PORT_BACKLOG Phase 4; curriculumMap hero_gap; cases_index; domain_coverage; D-058 | Remove five from PORT_IN_PROGRESS and delete scaffold routes | recommended; scaffolds started; principal may override the set |
