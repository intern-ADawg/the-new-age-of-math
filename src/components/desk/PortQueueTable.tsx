import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  portBacklogHref,
  portBacklogLabel,
  portBacklogRows,
  type PortBacklogStatus,
  type PortIntakeGaps,
  type PortSignOffs,
} from "../../desk/portBacklog";
import { api } from "../../lib/api";
import deskStyles from "../../pages/desk/CaseDesk.module.css";
import guideStyles from "../../pages/guide/GuideCurriculum.module.css";

type Variant = "desk" | "guide";

function statusClass(status: PortBacklogStatus, variant: Variant): string | undefined {
  if (status === "shipped") return variant === "desk" ? deskStyles.portStatusShipped : guideStyles.portStatusShipped;
  if (status === "awaiting_signoff") {
    return variant === "desk" ? deskStyles.portStatusAwaiting : guideStyles.portStatusAwaiting;
  }
  if (status === "in_registry") {
    return variant === "desk" ? deskStyles.portStatusRegistry : guideStyles.portStatusRegistry;
  }
  if (status === "in_progress") return variant === "desk" ? deskStyles.portStatusProgress : guideStyles.portStatusProgress;
  return variant === "desk" ? deskStyles.portStatusQueued : guideStyles.portStatusQueued;
}

export function PortQueueTable({ variant = "desk" }: { variant?: Variant }) {
  const [intakeGaps, setIntakeGaps] = useState<PortIntakeGaps | null>(null);
  const [signOffs, setSignOffs] = useState<PortSignOffs | null>(null);
  const [gapError, setGapError] = useState("");
  const [signOffError, setSignOffError] = useState("");

  useEffect(() => {
    let live = true;
    api<{ gaps: PortIntakeGaps; signOffs?: PortSignOffs }>("/api/desk/port-intake-gaps")
      .then((payload) => {
        if (!live) return;
        setIntakeGaps(payload.gaps ?? {});
        if (payload.signOffs && typeof payload.signOffs === "object") {
          setSignOffs(payload.signOffs);
          setSignOffError("");
        } else {
          setSignOffs(null);
          setSignOffError(
            "Live sign-off answers unavailable — Status is not trustworthy until desk reviews load. Unsigned cases are not shown as Shipped.",
          );
        }
      })
      .catch(() => {
        if (!live) return;
        setGapError(
          "Live intake counts unavailable — Status and Machine QA are not trustworthy until this loads (desk auth + local dev server).",
        );
        setIntakeGaps(null);
        setSignOffs(null);
      });
    return () => {
      live = false;
    };
  }, []);

  const liveReady = intakeGaps !== null && signOffs !== null;
  const rows = portBacklogRows(intakeGaps ?? undefined, signOffs ?? undefined);
  const tableClass = variant === "desk" ? `${deskStyles.qaTable} ${deskStyles.portQueueTable}` : guideStyles.table;
  const wrapClass = variant === "guide" ? guideStyles.tableWrap : undefined;

  const table = (
    <>
      {gapError ? <p className={deskStyles.detail}>{gapError}</p> : null}
      {signOffError ? <p className={deskStyles.detail}>{signOffError}</p> : null}
      <table className={tableClass}>
        <thead>
          <tr>
            <th scope="col">Case</th>
            <th scope="col">Phase</th>
            <th scope="col">Wave</th>
            <th scope="col">Machine QA</th>
            <th scope="col">Status</th>
            <th scope="col">Next action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                <Link to={portBacklogHref(row.id, row.status)}>{row.title}</Link>
                <span className={variant === "desk" ? deskStyles.portRowId : guideStyles.mono}> {row.id}</span>
              </td>
              <td>{row.phase}</td>
              <td>{row.wave}</td>
              <td>{intakeGaps === null ? "…" : row.machineQa}</td>
              <td>
                <span className={statusClass(row.status, variant)}>
                  {liveReady ? portBacklogLabel(row.status) : "…"}
                </span>
              </td>
              <td className={variant === "desk" ? deskStyles.portNextAction : guideStyles.portNextAction}>
                {row.nextAction}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );

  if (wrapClass) {
    return <div className={wrapClass}>{table}</div>;
  }
  return table;
}
