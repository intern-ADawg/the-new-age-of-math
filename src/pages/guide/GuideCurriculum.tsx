import { Fragment, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { PortQueueTable } from "../../components/desk/PortQueueTable";
import { CurriculumMapView } from "../../components/guide/CurriculumMapView";
import { GuideCaseLibrary } from "../../components/guide/GuideCaseLibrary";
import { api } from "../../lib/api";
import styles from "./GuideCurriculum.module.css";

type BranchCase = {
  title: string;
  case_id: string | null;
  tier: string | null;
  status?: string | null;
  domains_touched?: string[];
  shipped_in_hero_app: boolean;
  hero_gap?: boolean;
};

type SpineDomainRow = {
  domain: string;
  n_skills: number;
  n_covered: number;
  uncovered: number;
  pct: number | null;
};

type FeedingDomain = {
  n_feeding: number;
  n_cases_in_feeders: number | null;
  high_priority: { id: string; name: string }[];
  domains: { id: string; name: string }[];
  signature_skills_reachable: number | null;
  uncovered_signature_skills: number | null;
  starvation_reasons: string[];
};

type CaseTouch = {
  n_indexed: number;
  domains_touched: { label: string; n: number }[];
  primary_skills: { label: string; n: number }[];
  tiers: Record<string, number>;
};

const EMPTY_CASE_TOUCH: CaseTouch = {
  n_indexed: 0,
  domains_touched: [],
  primary_skills: [],
  tiers: {},
};

type Branch = {
  id: string;
  branch: string;
  band: string;
  phase: number;
  description?: string;
  acton_domains: string[];
  spine_by_domain: SpineDomainRow[];
  coverage: {
    state: string;
    pct: number | null;
    n_skills: number | null;
    n_covered: number | null;
    uncovered: number | null;
  };
  feeding: FeedingDomain | null;
  case_touch?: CaseTouch;
  case_starved: boolean;
  domain_starved: boolean;
  n_existing_cases: number;
  hero_shipped_count: number;
  hero_gap_count: number;
  hero_shipped: BranchCase[];
  hero_gaps: BranchCase[];
  existing_cases: BranchCase[];
};

type MapData = {
  available: boolean;
  reason?: string;
  generated_at?: string;
  headline?: {
    branches: number;
    case_starved_branches: number;
    domain_starved_branches: number;
    corpus_cases: number;
    approved_cases?: number;
    hero_shipped_total: number;
    spine_skills: number;
    spine_uncovered: number;
  };
  ensure_coverage?: Record<string, string>;
  pedagogy?: {
    spine?: string;
    khan_sync?: string;
    application?: string;
    branches?: string;
  };
  skill_heat?: {
    domains: {
      domain: string;
      n: number;
      uncovered: number;
      thin: number;
      healthy: number;
    }[];
    uncovered_samples: { domain: string; id: string; label: string }[];
  };
  branches?: Branch[];
  phases?: { phase: number; name: string; objective?: string }[];
  explorer?: {
    spine: { domains: ExplorerSpineDomain[] };
    interests: { clusters: { name: string; domains: ExplorerInterest[] }[] };
    model?: string;
  };
};

type ExplorerSpineDomain = {
  domain: string;
  n_skills: number;
  n_covered: number;
  uncovered: number;
  pct: number | null;
  groups: {
    group: string;
    n_skills: number;
    n_covered: number;
    pct: number | null;
    skills: {
      id: string;
      label: string;
      kind: string | null;
      n: number;
      status: "uncovered" | "thin" | "healthy";
      cases: { title: string; case_id: string | null; shipped_in_hero_app: boolean }[];
    }[];
  }[];
};

type ExplorerInterest = {
  id: string;
  name: string;
  cluster: string;
  one_line: string | null;
  why_it_engages: string | null;
  authoring_priority: string | null;
  math_branches: string[];
  n_signature_skills: number;
  n_uncovered_signature_skills: number | null;
  signature_skills?: {
    id: string;
    label: string;
    domain: string | null;
    n: number | null;
    uncovered: boolean | null;
  }[];
  uncovered_signature_skills?: {
    id: string;
    label: string;
    domain: string | null;
    n: number | null;
    uncovered: boolean | null;
  }[];
  cases: { title: string; case_id: string | null; shipped_in_hero_app: boolean }[];
  careers: { title: string; math_used: string | null; entry_path: string | null }[];
};

export function GuideCurriculum() {
  const [searchParams] = useSearchParams();
  const [data, setData] = useState<MapData | null>(null);
  const [err, setErr] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "gaps">("all");
  const [view, setView] = useState<"map" | "ops">(() =>
    searchParams.get("view") === "ops" ? "ops" : "map",
  );

  useEffect(() => {
    api<MapData>("/api/guide/curriculum-map")
      .then(setData)
      .catch((e: unknown) => setErr(e instanceof Error ? e.message : "Load failed"));
  }, []);

  if (err) {
    return (
      <div className={styles.page}>
        <p className={styles.err}>{err}</p>
      </div>
    );
  }

  if (!data) return <div className={styles.page}>Loading curriculum map…</div>;

  if (!data.available) {
    return (
      <div className={styles.page}>
        <h1>Curriculum map</h1>
        <p className={styles.sub}>
          Read-model not connected. Set <code>MATH_BUILDER_READMODEL</code> in <code>.env.local</code> to your Math
          Builder <code>readmodel/</code> folder (same data as{" "}
          <a href="https://math-builder-three.vercel.app/dashboard.html" target="_blank" rel="noreferrer">
            dashboard.html
          </a>
          ).
        </p>
        <Link to="/guide">← Guide home</Link>
      </div>
    );
  }

  const h = data.headline!;
  const rows =
    filter === "gaps"
      ? (data.branches || []).filter((b) => b.case_starved || b.domain_starved || b.hero_gap_count > 0)
      : data.branches || [];

  return (
    <div className={styles.page}>
      <p className={styles.kicker}>Core math curriculum map · Math Builder 2.0</p>
      <h1>{view === "map" ? "Spine · branches · careers" : "Branches → spine skills → corpus cases"}</h1>
      <p className={styles.lede}>
        {view === "map" ? (
          <>
            Khan Academy–aligned <strong>Common Core spine</strong> (skills + case evidence),{" "}
            <strong>Tree of Thought branches</strong> (MS→HS courses), and <strong>interest domains</strong> with real
            careers — same read-model as{" "}
            <a href="https://math-builder-three.vercel.app/dashboard.html" target="_blank" rel="noreferrer">
              dashboard.html
            </a>
            . Snapshot <span className={styles.mono}>{data.generated_at || "readmodel"}</span>.
          </>
        ) : (
          <>
            Each row is a <strong>curriculum_tree</strong> branch: <code>acton_domains</code> pick skills from{" "}
            <code>standards_spine.json</code>; <code>domain_coverage.json</code> ties interest domains and corpus cases;
            <code>cases_index.json</code> adds <code>domains_touched</code> per matched case. Hero counts use{" "}
            <code>shippedCases</code> only — no invented coverage. Snapshot{" "}
            <span className={styles.mono}>{data.generated_at || "readmodel"}</span>.
          </>
        )}
      </p>

      <HeadlineStats h={h} />

      <div className={styles.viewToggle}>
        <button
          type="button"
          className={view === "map" ? styles.chipOn : styles.chip}
          onClick={() => setView("map")}
        >
          Map — spine · branches · careers
        </button>
        <button
          type="button"
          className={view === "ops" ? styles.chipOn : styles.chip}
          onClick={() => setView("ops")}
        >
          Operations table
        </button>
      </div>

      {view === "map" && data.explorer && (
        <CurriculumMapView
          phases={data.phases || []}
          branches={data.branches || []}
          spineDomains={data.explorer.spine.domains}
          interestClusters={data.explorer.interests.clusters}
        />
      )}

      {view === "map" && !data.explorer && (
        <div>
          <p className={styles.callout}>
            <strong>Map data unavailable.</strong> The browser has curriculum data but the API process is still running old
            code, or <code>MATH_BUILDER_READMODEL</code> is unset.
          </p>
          <p className={styles.sub}>In the project folder, restart dev (Ctrl+C the dev terminal, then):</p>
          <pre className={styles.restartCode}>npm run dev</pre>
          <p className={styles.sub}>
            Ensure <code>.env.local</code> includes <code>MATH_BUILDER_READMODEL</code> pointing at your Math Builder{" "}
            <code>readmodel/</code> folder. Hard-refresh after the terminal shows{" "}
            <code>Math Builder http://127.0.0.1:5173</code>.
          </p>
        </div>
      )}

      {view === "ops" && (
        <Fragment>
      <section className={styles.section}>
        <h2>Next ports</h2>
        <p className={styles.sub}>
          Human-ordered backlog (not the per-branch <strong>Rebuild queue</strong> below). Code mirror:{" "}
          <code>src/desk/portBacklog.ts</code>. Process one-pager: <code>decisions/PORT_RUNBOOK.md</code>.
        </p>
        <PortQueueTable variant="guide" />
      </section>

      <details className={styles.details}>
        <summary>How to read this map (vs port backlog)</summary>
        {data.pedagogy && (
          <ul className={styles.pedagogy}>
            <li>{data.pedagogy.spine}</li>
            <li>{data.pedagogy.khan_sync}</li>
            <li>{data.pedagogy.application}</li>
            <li>{data.pedagogy.branches}</li>
          </ul>
        )}
        <p className={styles.sub}>
          <strong>Port backlog</strong> table above is the ordered next-port list. Branch <strong>Rebuild queue</strong> rows below are corpus hero gaps
          by math branch, not that list. Desk <strong>Not opened</strong> is an alphabetical corpus sample with pipeline
          blockers/gaps.
        </p>
        <CoverageRules rules={data.ensure_coverage} embedded />
      </details>

      {data.skill_heat && (
        <section className={styles.section}>
          <h2>Spine health (all domains)</h2>
          <p className={styles.sub}>
            Skills with zero <code>covered_by[]</code> tags — queue for new cases or tagging. Thin = 1–2 cases; healthy =
            3+.
          </p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Spine domain</th>
                  <th>Skills</th>
                  <th>Uncovered</th>
                  <th>Thin</th>
                  <th>Healthy</th>
                </tr>
              </thead>
              <tbody>
                {data.skill_heat.domains.map((d) => (
                  <tr key={d.domain} className={d.uncovered > 0 ? styles.alert : undefined}>
                    <td>{d.domain}</td>
                    <td className={styles.mono}>{d.n}</td>
                    <td className={styles.mono}>{d.uncovered}</td>
                    <td className={styles.mono}>{d.thin}</td>
                    <td className={styles.mono}>{d.healthy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data.skill_heat.uncovered_samples.length > 0 && (
            <details className={styles.details}>
              <summary>Sample uncovered spine skills</summary>
              <ul className={styles.caseList}>
                {data.skill_heat.uncovered_samples.map((s) => (
                  <li key={s.id}>
                    <span className={styles.muted}>{s.domain}</span> — {s.label}{" "}
                    <span className={styles.mono}>({s.id})</span>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>
      )}

      <section className={styles.section}>
        <h2>Per-branch coverage</h2>
        <p className={styles.sub}>
          Expand a branch for spine breakdown by math domain, interest feeders, corpus <code>domains_touched</code>, and
          Hero ship status.
        </p>
      </section>

      <div className={styles.filters}>
        <button
          type="button"
          className={filter === "all" ? styles.chipOn : styles.chip}
          onClick={() => setFilter("all")}
        >
          All branches
        </button>
        <button
          type="button"
          className={filter === "gaps" ? styles.chipOn : styles.chip}
          onClick={() => setFilter("gaps")}
        >
          Gaps only
        </button>
        <span className={styles.count}>{rows.length} shown</span>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Branch</th>
              <th>Spine (branch scope)</th>
              <th>Corpus</th>
              <th>Hero 2.0</th>
              <th>Gaps</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((b) => {
              const touch = b.case_touch ?? EMPTY_CASE_TOUCH;
              return (
              <Fragment key={b.id}>
                <tr className={b.case_starved || b.domain_starved ? styles.alert : undefined}>
                  <td>
                    <button type="button" className={styles.linkBtn} onClick={() => setOpen(open === b.id ? null : b.id)}>
                      {open === b.id ? "▾" : "▸"} {b.branch}
                    </button>
                    <div className={styles.phase}>
                      {b.band} · phase {b.phase}
                    </div>
                    {b.acton_domains.length > 0 && (
                      <div className={styles.domainChips}>
                        {b.acton_domains.map((d) => (
                          <span key={d} className={styles.domainChip}>
                            {d}
                          </span>
                        ))}
                      </div>
                    )}
                  </td>
                  <td>
                    <BranchSpineSummary branch={b} />
                  </td>
                  <td>
                    <div className={styles.mono}>
                      <strong>{b.n_existing_cases}</strong> in branch domains
                    </div>
                    {touch.n_indexed > 0 && (
                      <RecordTouchShort touch={touch} />
                    )}
                  </td>
                  <td className={styles.mono}>
                    <span className={styles.heroOk}>{b.hero_shipped_count} shipped</span>
                    {b.hero_gap_count > 0 && (
                      <span className={styles.heroGap}> · {b.hero_gap_count} to rebuild</span>
                    )}
                  </td>
                  <td>
                    <BranchSignals branch={b} />
                  </td>
                </tr>
                {open === b.id && (
                  <tr>
                    <td colSpan={5} className={styles.detail}>
                      <BranchDetail branch={b} />
                    </td>
                  </tr>
                )}
              </Fragment>
            );
            })}
          </tbody>
        </table>
      </div>
        </Fragment>
      )}

      <GuideCaseLibrary />

      <p className={styles.nav}>
        <Link to="/guide">Guide operations</Link> · <a href="#approved-case-library">Approved case library</a> ·{" "}
        <Link to="/home">Hero desk</Link> · <Link to="/desk">Case desk</Link>
      </p>
    </div>
  );
}

function BranchSpineSummary({ branch }: { branch: Branch }) {
  const c = branch.coverage;
  if (c.state === "unmapped") {
    return <span className={styles.muted}>no acton_domains</span>;
  }
  const weak = branch.spine_by_domain.filter((d) => d.uncovered > 0);
  return (
    <div>
      <strong>{c.pct}%</strong>
      <span className={styles.muted}>
        {" "}
        ({c.n_covered}/{c.n_skills} skills)
      </span>
      {weak.length > 0 && (
        <div className={styles.muted}>
          {weak.length} domain{weak.length > 1 ? "s" : ""} with uncovered skills
        </div>
      )}
    </div>
  );
}

function RecordTouchShort({ touch }: { touch: CaseTouch }) {
  const top = touch.domains_touched.slice(0, 3);
  if (!top.length) return null;
  return (
    <div className={styles.touchShort}>
      {top.map((d) => (
        <span key={d.label}>
          {d.label} <span className={styles.mono}>({d.n})</span>
        </span>
      ))}
      {touch.domains_touched.length > 3 && (
        <span className={styles.muted}>+{touch.domains_touched.length - 3} more</span>
      )}
    </div>
  );
}

function BranchSignals({ branch }: { branch: Branch }) {
  return (
    <>
      {branch.case_starved && <span className={styles.pillFlag}>case-starved</span>}
      {branch.domain_starved && <span className={styles.pillWarn}>domain-starved</span>}
      {branch.hero_gap_count > 0 && !branch.case_starved && !branch.domain_starved && (
        <span className={styles.pillWarn}>hero gap</span>
      )}
      {!branch.case_starved && !branch.domain_starved && branch.hero_gap_count === 0 && (
        <span className={styles.pillOk}>corpus + spine OK</span>
      )}
    </>
  );
}

function BranchDetail({ branch }: { branch: Branch }) {
  const touch = branch.case_touch ?? EMPTY_CASE_TOUCH;
  return (
    <div className={styles.detailGrid}>
      {branch.description && (
        <p className={styles.branchDesc}>{branch.description}</p>
      )}

      {branch.spine_by_domain.length > 0 && (
        <section className={styles.detailBlock}>
          <h3>Spine skills by math domain</h3>
          <p className={styles.blockSub}>From branch <code>acton_domains</code> × <code>standards_spine.json</code></p>
          <table className={styles.miniTable}>
            <thead>
              <tr>
                <th>Domain</th>
                <th>Covered</th>
                <th>Uncovered</th>
              </tr>
            </thead>
            <tbody>
              {branch.spine_by_domain.map((d) => (
                <tr key={d.domain} className={d.uncovered > 0 ? styles.alert : undefined}>
                  <td>{d.domain}</td>
                  <td className={styles.mono}>
                    {d.n_covered}/{d.n_skills} ({d.pct}%)
                  </td>
                  <td className={styles.mono}>{d.uncovered}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {branch.feeding && (
        <section className={styles.detailBlock}>
          <h3>Interest domains (feeders)</h3>
          <p className={styles.blockSub}>
            <span className={styles.mono}>{branch.feeding.n_feeding}</span> feeding domains ·{" "}
            <span className={styles.mono}>{branch.feeding.n_cases_in_feeders ?? "—"}</span> corpus cases in those feeders
            {branch.feeding.signature_skills_reachable != null && (
              <>
                {" "}
                · <span className={styles.mono}>{branch.feeding.signature_skills_reachable}</span> signature skills reachable
                {branch.feeding.uncovered_signature_skills != null && branch.feeding.uncovered_signature_skills > 0 && (
                  <span className={styles.heroGap}>
                    {" "}
                    ({branch.feeding.uncovered_signature_skills} uncovered)
                  </span>
                )}
              </>
            )}
          </p>
          {branch.feeding.starvation_reasons.length > 0 && (
            <ul className={styles.reasonList}>
              {branch.feeding.starvation_reasons.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          )}
          <ul className={styles.feederList}>
            {branch.feeding.domains.map((d) => (
              <li key={d.id}>
                <span className={styles.mono}>{d.id}</span> — {d.name}
              </li>
            ))}
          </ul>
        </section>
      )}

      {(touch.domains_touched.length > 0 || touch.primary_skills.length > 0) && (
        <section className={styles.detailBlock}>
          <h3>Case index touch profile</h3>
          <p className={styles.blockSub}>
            Aggregated <code>domains_touched</code> from {touch.n_indexed} matched{" "}
            <code>cases_index</code> rows in this branch
          </p>
          {touch.domains_touched.length > 0 && (
            <>
              <div className={styles.touchLabel}>Math domains touched</div>
              <ul className={styles.tagList}>
                {touch.domains_touched.map((d) => (
                  <li key={d.label}>
                    {d.label} <span className={styles.mono}>×{d.n}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          {touch.primary_skills.length > 0 ? (
            <>
              <div className={styles.touchLabel}>Primary skills (index)</div>
              <ul className={styles.tagList}>
                {touch.primary_skills.map((d) => (
                  <li key={d.label}>
                    <span className={styles.mono}>{d.label}</span> ×{d.n}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className={styles.muted}>
              No <code>primary_skill</code> on index rows yet — per-step tags live in case HTML until ported.
            </p>
          )}
          {Object.keys(touch.tiers).length > 0 && (
            <p className={styles.tierRow}>
              Tiers:{" "}
              {Object.entries(touch.tiers)
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([t, n]) => `${t} (${n})`)
                .join(" · ")}
            </p>
          )}
        </section>
      )}

      <section className={styles.detailBlock}>
        <h3>Hero 2.0 ship status</h3>
        <div className={styles.heroColumns}>
          <div>
            <div className={styles.touchLabel}>Shipped ({branch.hero_shipped.length})</div>
            {branch.hero_shipped.length === 0 ? (
              <p className={styles.muted}>None shipped in this branch yet.</p>
            ) : (
              <ul className={styles.caseList}>
                {branch.hero_shipped.map((c) => (
                  <CaseRow key={c.case_id || c.title} c={c} />
                ))}
              </ul>
            )}
          </div>
          <div>
            <div className={styles.touchLabel}>Rebuild queue ({branch.hero_gaps.length})</div>
            {branch.hero_gaps.length === 0 ? (
              <p className={styles.muted}>No published/legacy gaps in this branch.</p>
            ) : (
              <ul className={styles.caseList}>
                {branch.hero_gaps.map((c) => (
                  <CaseRow key={c.case_id || c.title} c={c} />
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <details className={styles.details}>
        <summary>All corpus cases in branch ({branch.existing_cases.length})</summary>
        <ul className={styles.caseList}>
          {branch.existing_cases.map((c) => (
            <li key={c.title}>
              {c.shipped_in_hero_app ? "✓" : c.hero_gap ? "◎" : "○"} {c.title}
              {c.case_id && (
                <span className={styles.muted}>
                  {" "}
                  · {c.case_id}
                  {c.tier ? ` · ${c.tier}` : ""}
                  {c.shipped_in_hero_app ? (
                    <>
                      {" "}
                      · <Link to={`/case/${c.case_id}`}>Hero route</Link>
                    </>
                  ) : c.case_id ? (
                    <>
                      {" "}
                      · <Link to={`/guide/library/${c.case_id}`}>Preview</Link>
                    </>
                  ) : null}
                </span>
              )}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

function CaseRow({ c }: { c: BranchCase }) {
  return (
    <li>
      {c.title}
      {c.case_id && (
        <span className={styles.muted}>
          {" "}
          · {c.case_id}
          {c.tier ? ` · ${c.tier}` : ""}
          {c.shipped_in_hero_app ? (
            <>
              {" "}
              · <Link to={`/case/${c.case_id}`}>Hero</Link>
            </>
          ) : c.case_id ? (
            <>
              {" "}
              · <Link to={`/guide/library/${c.case_id}`}>Preview</Link>
            </>
          ) : null}
        </span>
      )}
    </li>
  );
}

function HeadlineStats({ h }: { h: NonNullable<MapData["headline"]> }) {
  return (
    <div className={styles.stats}>
      {[
        [h.branches, "branches"],
        [h.approved_cases ?? h.corpus_cases, "approved cases"],
        [h.hero_shipped_total, "in Hero 2.0"],
        [h.case_starved_branches, "case-starved"],
        [h.domain_starved_branches, "domain-starved"],
        [h.spine_uncovered, "spine skills uncovered"],
      ].map(([v, label]) => (
        <div key={String(label)} className={styles.stat}>
          <div className={styles.statV}>{v ?? "—"}</div>
          <div className={styles.statK}>{label}</div>
        </div>
      ))}
    </div>
  );
}

function CoverageRules({ rules, embedded }: { rules?: Record<string, string>; embedded?: boolean }) {
  if (!rules) return null;
  const body = (
    <ul className={embedded ? styles.pedagogy : undefined}>
      {Object.entries(rules).map(([k, v]) => (
        <li key={k}>
          <span className={styles.mono}>{k}</span>: {v}
        </li>
      ))}
    </ul>
  );
  if (embedded) return body;
  return (
    <div className={styles.callout}>
      <strong>Ensure coverage</strong>
      {body}
    </div>
  );
}