import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";
import styles from "./GuideCaseLibrary.module.css";

export type ApprovedCase = {
  id: string;
  title: string;
  status: string;
  tier: string | null;
  band: string[];
  studio: string | null;
  domains_touched: string[];
  standards_count: number | null;
  complexity: number | null;
  shipped_in_hero_app: boolean;
  port_in_progress: boolean;
  assignable: boolean;
  hero_route: string | null;
  preview_route: string;
};

export type ApprovedLibrary = {
  available: boolean;
  reason?: string;
  total: number;
  published: number;
  legacy: number;
  shipped_in_hero_app: number;
  cases: ApprovedCase[];
};

type Filter = "all" | "published" | "legacy" | "shipped" | "library";

type Props = {
  heading?: string;
  selectedLearner?: string;
  assignBusy?: string;
  onAssign?: (caseId: string) => void;
  library?: ApprovedLibrary | null;
};

export function GuideCaseLibrary({
  heading = "Approved case library",
  selectedLearner,
  assignBusy,
  onAssign,
  library: libraryProp,
}: Props) {
  const [library, setLibrary] = useState<ApprovedLibrary | null>(libraryProp ?? null);
  const [err, setErr] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    if (libraryProp) {
      setLibrary(libraryProp);
      return;
    }
    api<ApprovedLibrary>("/api/guide/case-library")
      .then(setLibrary)
      .catch((e: unknown) => setErr(e instanceof Error ? e.message : "Library failed to load"));
  }, [libraryProp]);

  const rows = useMemo(() => {
    const all = library?.cases || [];
    const q = query.trim().toLowerCase();
    return all.filter((c) => {
      if (filter === "published" && c.status !== "published") return false;
      if (filter === "legacy" && c.status !== "legacy") return false;
      if (filter === "shipped" && !c.shipped_in_hero_app) return false;
      if (filter === "library" && c.shipped_in_hero_app) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        (c.tier || "").toLowerCase().includes(q) ||
        (c.studio || "").toLowerCase().includes(q) ||
        c.band.some((b) => b.toLowerCase().includes(q)) ||
        c.domains_touched.some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [library, query, filter]);

  if (err) {
    return (
      <section className={styles.section} aria-label={heading}>
        <h2>{heading}</h2>
        <p className={styles.err}>{err}</p>
      </section>
    );
  }

  if (!library) {
    return (
      <section className={styles.section} aria-label={heading}>
        <h2>{heading}</h2>
        <p className={styles.sub}>Loading the approved case library…</p>
      </section>
    );
  }

  if (!library.available) {
    return (
      <section className={styles.section} aria-label={heading}>
        <h2>{heading}</h2>
        <p className={styles.sub}>Connect the read-model to list every published and legacy case.</p>
      </section>
    );
  }

  return (
    <section className={styles.section} id="approved-case-library" aria-label={heading}>
      <h2>
        {heading}
        <span className={styles.badge}>{library.total}</span>
      </h2>
      <p className={styles.sub}>
        Full approved library: {library.published} published and {library.legacy} legacy cases.{" "}
        {library.shipped_in_hero_app} are shipped in the Hero app and assignable. The rest stay visible
        here for planning, preview, and curriculum coverage.
      </p>

      <div className={styles.toolbar}>
        <label className={styles.search}>
          <span className={styles.sub}>Search</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Title, id, domain, tier, band…"
          />
        </label>
        <div className={styles.filters}>
          {(
            [
              ["all", `All ${library.total}`],
              ["published", `Published ${library.published}`],
              ["legacy", `Legacy ${library.legacy}`],
              ["shipped", `In Hero ${library.shipped_in_hero_app}`],
              ["library", "Library only"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={filter === id ? styles.chipOn : styles.chip}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <span className={styles.count}>{rows.length} shown</span>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Case</th>
              <th>Status</th>
              <th>Tier</th>
              <th>Band</th>
              <th>Domains</th>
              <th>Hero 2.0</th>
              <th>Open</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id}>
                <td>
                  <Link to={c.preview_route}>{c.title}</Link>
                  <div className={styles.mono}>{c.id}</div>
                </td>
                <td>{c.status}</td>
                <td className={styles.mono}>{c.tier || "—"}</td>
                <td>{c.band.length ? c.band.join(", ") : "—"}</td>
                <td className={styles.domains}>
                  {c.domains_touched.length ? c.domains_touched.join(" · ") : "—"}
                </td>
                <td>
                  {c.shipped_in_hero_app ? (
                    <span className={styles.shipped}>Shipped</span>
                  ) : c.port_in_progress ? (
                    <span className={styles.progress}>In progress</span>
                  ) : (
                    <span className={styles.queued}>Library</span>
                  )}
                </td>
                <td className={styles.actions}>
                  <Link to={c.preview_route}>Preview</Link>
                  {c.hero_route && c.shipped_in_hero_app ? (
                    <Link to={c.hero_route}>Hero</Link>
                  ) : null}
                  {onAssign && selectedLearner && c.assignable ? (
                    <button
                      type="button"
                      className={styles.assign}
                      disabled={assignBusy === `${selectedLearner}-${c.id}`}
                      onClick={() => onAssign(c.id)}
                    >
                      Assign
                    </button>
                  ) : null}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7}>No approved cases match this search.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
