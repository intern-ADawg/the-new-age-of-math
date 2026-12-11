# Doctrine — Math Builder 2.0

**As-of 2026-12-10.** These are hard lines for **this app and desk**. They are not the Math Builder library gate (MCS-xx in the corpus repo). When a library rule and a desk rule disagree on what may be *written*, **D-015 wins**: this app does not write the case library.

**Humility clause.** Standards get stricter as we learn. A row here can be **superseded** by a later row and a dated entry in `PROCESS.md` § Change log. Retroactive application of a *new* bar uses a **desk adjudication** with its own as-of date; it does not rewrite an older **library snapshot** unless the principal explicitly orders a library run.

| ID | Rule | Enforcement (today) |
|---|---|---|
| MB2-01 | **No library write.** Drafts, desk runs, and reviews stay in this repo. | D-015; `DeskDraft.libraryWrite === false` |
| MB2-02 | **Two gap lists stay visible.** Pipeline gaps and `case.json` qa gaps are different records; do not blend counts. | D-039; `libraryProofs` records array; ReviewColumn headline |
| MB2-03 | **Missing probe ≠ pass ≠ N/A without reason.** A probe absent from the library file is not a pass. Call it **not in that gate** only with date and doctrine (e.g. six-probe run before P7 existed). | `rules.ts`; `place.ts`; principal 2026-11-27 |
| MB2-04 | **Desk adjudication is a third record class.** Current-bar checks (e.g. P7 on the rebuilt React case) may be recorded here with `source: math-builder-2.0-desk` and as-of date. They do not overwrite `case.json.qa.tier2` in the library. | `desk-reviews/*-p7.json` (when filed); tests assert library P7 unchanged |
| MB2-05 | **Chapter pass ≠ stored gate refresh.** Green chapter rows grade this app's pages; they do not change pipeline gap totals or library probe rows. | D-038; `chapterRubric.ts` |
| MB2-06 | **Human review marks are not Tier 2 probes.** Story / warm-up / coach / data sign-off is local only. | D-020; `humanReview.ts` |
| MB2-07 | **Returned cases are not rescored.** After a cycle returns a case, later presentation or film bars apply to the **next named case**, not backward. | D-038 |
| MB2-08 | **Neon is the learner write store.** Corpus, curriculum tree, and case library are read-only imports. | D-043; `PLATFORM_PLAN.md` §1 |
| MB2-09 | **One named case per intake cycle.** Rebuild every red row; return once with walk and honest metrics. | D-037; `intakeChecklist.ts` |
| MB2-10 | **Teach the process, not only the gate.** When the library gate lags our best knowledge, run the current bar on the desk build and file it under MB2-04; do not pretend the library already says it. | Principal 2026-11-27 (P7); this doctrine row |
| MB2-11 | **Dilemma must show context and importance.** Two option cards are not enough. A filed bundle in `dilemmaContextBundles.ts` must separate principal stake, hero task, what the Hero does not decide, option insights, and why the math matters. Intake row **Dilemma context** is **gap** when a bundle fails grading; **not-recorded** when no bundle is filed (prior ports are not rescored). | D-048; `dilemmaContext.ts`; `intakeChecklist.ts`; `caseMetrics.ts` |
| MB2-12 | **Visible student route ≠ shippable.** A `/case/…` URL may exist for scaffold, UAT, and probe checks on rebuilt surfaces; **assignability** requires machine intake green, filed UAT where required, principal desk sign-off, ops gate pass, and listing in `shippedCases` (not `PORT_IN_PROGRESS`). Corpus pipeline or library probe PASS alone does not imply ship. | D-051; `CASE_LIFECYCLE.md`; `PROGRESS_WAVES.md` Wave 5; `CodebreakerWork.tsx` banner; `shipped-cases.test.js` |
| MB2-13 | **Browser cache is not learner SoR.** When Clerk + Neon are active, hydrate progress and events from the API; `localStorage` is offline cache and retry queue only. Corpus, desk files, and stateless Coach stay out of Neon per `DATA_RECORDS.md`. | D-053; `events.ts`; `syncProgress.ts`; `DATA_RECORDS.md` |
| MB2-14 | **Principal desk sign-off waits on machine intake green.** Human yes/no on `/desk/library/…` is blocked in UI and API until `intakeGapCount === 0` for that case (all required intake rows pass). Ladder items like Verified classroom or library P7 may still be open. | D-056; `humanReview.ts`; `machineIntake.ts`; `ReviewColumn.tsx`; `reviewStore` + POST `/api/desk/reviews` |

**Wiring goal.** Each MB2 row should gain a test or file pointer in the Enforcement column as we touch that code. Unwired rows are still binding for humans; they are not yet machine-checked.