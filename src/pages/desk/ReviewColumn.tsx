import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DRIVING_AGE_FINDINGS, DRIVING_AGE_RECORDS } from "../../desk/findings";
import { libraryProof, type CheckRecord } from "../../desk/libraryProofs";
import { deskP7Run } from "../../desk/atcP7Record";
import { openStep, ladder } from "../../desk/place";
import { probeTally } from "../../desk/probeOverlay";
import { checkState, type DeskDraft } from "../../desk/rules";
import { deskMetricsForCase } from "../../desk/caseMetrics";
import { isPortDeskCaseId } from "../../desk/portDeskProofs";
import { FormatAndChapters } from "./FormatAndChapters";
import { useMachineIntake } from "../../desk/useMachineIntake";
import { HumanReviewForm } from "./HumanReview";
import styles from "./CaseDesk.module.css";

export function ReviewColumn({ draft }: { draft: DeskDraft }) {
  const navigate = useNavigate();
  const { gapCount: machineIntakeGaps, audioLoadError: intakeAudioError } = useMachineIntake(draft.id);
  const [openId, setOpenId] = useState<string | null>(null);
  const [openMetric, setOpenMetric] = useState<string | null>(null);
  const state = checkState(draft);
  const check = state === "stored" ? draft.check : null;
  const probes = draft.probes;
  const probeCounts = check ? probeTally(draft) : { recorded: 0, fails: 0 };
  const recorded = probeCounts.recorded;
  const fails = probeCounts.fails;
  const deskP7 = deskP7Run(draft.id);
  const steps = ladder(draft);
  const open = openStep(steps);
  const findings = draft.id === "driving-age" ? DRIVING_AGE_FINDINGS : [];
  const records: CheckRecord[] =
    draft.id === "driving-age" ? DRIVING_AGE_RECORDS : (libraryProof(draft.id)?.records ?? []);
  const deskMetrics = deskMetricsForCase(draft.id);

  const definitions: Record<string, { title: string; body: string }> = check
    ? {
        blockers: {
          title: "Blockers",
          body: `A blocker stops the case. The pipeline file dated ${check.asOf} records ${check.blockers}.`,
        },
        gaps: {
          title: "Gaps",
          body: `A gap is written down. It does not stop the case, and it is not a pass. That file records ${check.gaps}.`,
        },
        margin: {
          title: "Margin",
          body:
            check.marginPct === null
              ? "How far apart the two options are on the main measure. The bar is 20%. No margin is stored for this case. This desk does not compute one."
              : `How far apart the two options are on the main measure. The bar is 20%. On file: ${check.marginPct}%, as of ${check.marginAsOf ?? check.asOf}.`,
        },
        probes: {
          title: "Probes",
          body: `Seven checks of the math and the sources. ${recorded} of 7 are recorded, ${fails} FAIL${probes ? `, as of ${probes.asOf}` : ""}. A recorded disclosure is not a FAIL. A probe that was not run is not a pass.`,
        },
        verified: {
          title: "Verified",
          body: `Verified means a classroom run is on file. This one is ${check.verified ? "on file" : "not on file"}. Published is not the same as verified.`,
        },
        records: {
          title: "Stored totals",
          body: `${records
            .map((record) => recordLine(record))
            .join(" ")} This desk does not pick one official count.`,
        },
        ...Object.fromEntries(
          deskMetrics.map((m) => [m.id, { title: m.title, body: m.body }]),
        ),
      }
    : Object.fromEntries(deskMetrics.map((m) => [m.id, { title: m.title, body: m.body }]));

  function toggleMetric(id: string) {
    setOpenMetric((current) => (current === id ? null : id));
  }

  return (
    <div className={styles.reviewCol}>
      <h2>Where this case is</h2>
      <ol className={styles.ladder}>
        {steps.map((step) => (
          <li key={step.id}>
            <span className={`${styles.badge} ${step.state === "done" ? styles.pass : step.state === "open" ? styles.notYet : styles.notMeasured}`}>
              {step.state === "done" ? "Done" : step.state === "open" ? "Open" : "Not recorded"}
            </span>
            <div>
              <strong>{step.label}</strong>
              <p className={styles.detail}>{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      {open && (
        <p className={styles.summary}>
          The open step is {open.label}. {open.detail}
        </p>
      )}

      <h2>Case metrics</h2>
      {isPortDeskCaseId(draft.id) && (
        <p className={styles.summary}>
          Blockers, gaps, and margin are from the published pipeline file. Tier 2 probe counts use the desk adjudication
          overlay when filed (library `probes` on this row may still be null). A classroom run is not on file. Named pipeline
          gaps are under Stored totals; this app does not name them.
        </p>
      )}
      {draft.id === "air-traffic-controller" && (
        <p className={styles.summary}>
          These counts are the stored library record. This rebuild did not refresh them. The chapter passes are a different check. The pipeline row records 9 gaps and does not name them. The case file from 17 Aug 2026 records 2 gaps, T1-10 and T1-18 — a six-probe gate; P7 was added on 3 Sep 2026 and is not in that file.
          {deskP7
            ? ` Desk P7 re-run ${deskP7.asOf} on this app’s student packet: ${deskP7.verdict}. ${deskP7.coldReadNote} Named concepts: ${deskP7.namedConcepts.join(", ")}.`
            : ""}
        </p>
      )}
      {check ? (
        <ul className={styles.metrics}>
          <li>
            <a href="#metric-blockers" title="A blocker stops the case. This file records none." onClick={(event) => { event.preventDefault(); toggleMetric("blockers"); }}>
              <strong>{check.blockers}</strong>
              <span>blockers</span>
            </a>
          </li>
          <li>
            <a href="#metric-gaps" title="A gap is on file. It does not stop the case, and it is not a pass." onClick={(event) => { event.preventDefault(); toggleMetric("gaps"); }}>
              <strong>{check.gaps}</strong>
              <span>gaps</span>
            </a>
          </li>
          <li>
            <a href="#metric-margin" title="How far apart the two options are. The bar is 20%." onClick={(event) => { event.preventDefault(); toggleMetric("margin"); }}>
              <strong>{check.marginPct === null ? "—" : `${check.marginPct}%`}</strong>
              <span>margin</span>
            </a>
          </li>
          <li>
            <a href="#metric-probes" title="Seven checks of the math and the sources. A missing probe is not a pass." onClick={(event) => { event.preventDefault(); toggleMetric("probes"); }}>
              <strong>{recorded} of 7</strong>
              <span>{fails} FAIL</span>
            </a>
          </li>
          <li>
            <a href="#metric-verified" title="Verified means a classroom run is on file. Published is not the same thing." onClick={(event) => { event.preventDefault(); toggleMetric("verified"); }}>
              <strong>{check.verified ? "Yes" : "No"}</strong>
              <span>verified</span>
            </a>
          </li>
          {deskMetrics.map((m) => (
            <li key={m.id}>
              <a
                href={`#metric-${m.id}`}
                title={m.body.slice(0, 120)}
                onClick={(event) => {
                  event.preventDefault();
                  toggleMetric(m.id);
                }}
              >
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <p className={styles.detail}>
            {state === "stale"
              ? "The stored check is stale. These numbers are not shown as current."
              : "No stored check is on this draft."}
          </p>
          {deskMetrics.length > 0 && (
            <ul className={styles.metrics}>
              {deskMetrics.map((m) => (
                <li key={m.id}>
                  <a
                    href={`#metric-${m.id}`}
                    title={m.body.slice(0, 120)}
                    onClick={(event) => {
                      event.preventDefault();
                      toggleMetric(m.id);
                    }}
                  >
                    <strong>{m.value}</strong>
                    <span>{m.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      {records.length > 0 && (
        <ul className={styles.records}>
          {records.map((record) => (
            <li key={record.source}>
              <a href="#metric-records" title="These are stored totals. This desk does not pick one official count." onClick={(event) => { event.preventDefault(); toggleMetric("records"); }}>
                {recordLine(record)}
              </a>
            </li>
          ))}
        </ul>
      )}
      {openMetric && definitions[openMetric] && (
        <div id={`metric-${openMetric}`} className={styles.metricDefs}>
          <p>
            <strong>{definitions[openMetric].title}.</strong> {definitions[openMetric].body}
          </p>
        </div>
      )}

      <FormatAndChapters caseId={draft.id} />

      <h2>Major findings</h2>
      {findings.length === 0 ? (
        <p className={styles.detail}>No named findings are on this page.</p>
      ) : (
        <ul className={styles.findingList}>
          {findings.map((finding) => {
            const openRow = openId === finding.id;
            return (
              <li key={finding.id}>
                <button
                  type="button"
                  aria-expanded={openRow}
                  className={styles.findingButton}
                  onClick={() => setOpenId(openRow ? null : finding.id)}
                >
                  <span className={`${styles.badge} ${styles.gap}`}>Gap</span>
                  <span>
                    {finding.id} · {finding.name}
                  </span>
                </button>
                {openRow && (
                  <div className={styles.findingBody}>
                    <p>{finding.plain}</p>
                    <p className={styles.rule}>{finding.severityNote}</p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      <HumanReviewForm
        caseId={draft.id}
        machineIntakeGaps={machineIntakeGaps}
        intakeAudioError={intakeAudioError}
        onSignedOff={() => navigate("/desk")}
      />
    </div>
  );
}

function recordLine(record: CheckRecord): string {
  const totals =
    record.checksRun === null || record.checksPass === null
      ? "check total not in this record"
      : `${record.checksRun} run, ${record.checksPass} passed`;
  const gaps = `${record.gaps} ${record.gaps === 1 ? "gap" : "gaps"}`;
  const blockers = `${record.blockers} ${record.blockers === 1 ? "blocker" : "blockers"}`;
  return `${record.source}, ${record.asOf}: ${totals}, ${gaps}, ${blockers}.`;
}
