import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CurriculumFlowGraph } from "./CurriculumFlowGraph";
import styles from "../../pages/guide/GuideCurriculum.module.css";

type CaseRef = {
  title: string;
  case_id: string | null;
  shipped_in_hero_app: boolean;
};

type SpineSkill = {
  id: string;
  label: string;
  kind: string | null;
  n: number;
  status: "uncovered" | "thin" | "healthy";
  cases: CaseRef[];
};

type SpineGroup = {
  group: string;
  n_skills: number;
  n_covered: number;
  pct: number | null;
  skills: SpineSkill[];
};

type SpineDomain = {
  domain: string;
  n_skills: number;
  n_covered: number;
  uncovered: number;
  pct: number | null;
  groups: SpineGroup[];
};

type Career = {
  title: string;
  math_used: string | null;
  entry_path: string | null;
};

type SignatureSkill = {
  id: string;
  label: string;
  domain: string | null;
  n: number | null;
  uncovered: boolean | null;
};

type InterestDomain = {
  id: string;
  name: string;
  cluster: string;
  one_line: string | null;
  why_it_engages: string | null;
  authoring_priority: string | null;
  math_branches: string[];
  n_signature_skills: number;
  n_uncovered_signature_skills: number | null;
  signature_skills?: SignatureSkill[];
  uncovered_signature_skills?: SignatureSkill[];
  cases: CaseRef[];
  careers: Career[];
};

type Branch = {
  id: string;
  branch: string;
  band: string;
  phase: number;
  description?: string;
  acton_domains: string[];
  coverage: { pct: number | null; n_covered: number | null; n_skills: number | null };
  hero_shipped_count: number;
  hero_gap_count: number;
  case_starved: boolean;
  domain_starved: boolean;
  existing_cases?: CaseRef[];
};

type Phase = {
  phase: number;
  name: string;
  objective?: string;
};

type Props = {
  phases: Phase[];
  branches: Branch[];
  spineDomains: SpineDomain[];
  interestClusters: { name: string; domains: InterestDomain[] }[];
};

function progressClass(pct: number | null | undefined) {
  if (pct == null) return styles.ringMuted;
  if (pct >= 80) return styles.ringHealthy;
  if (pct >= 40) return styles.ringThin;
  return styles.ringBare;
}

function MasteryRing({ pct, size = 36 }: { pct: number | null | undefined; size?: number }) {
  const p = pct ?? 0;
  const deg = Math.min(100, Math.max(0, p)) * 3.6;
  return (
    <span
      className={`${styles.ring} ${progressClass(pct)}`}
      style={{
        width: size,
        height: size,
        background: `conic-gradient(currentColor ${deg}deg, var(--ring-track, #e8e6e1) ${deg}deg)`,
      }}
      aria-hidden
    />
  );
}

function CaseChip({ c }: { c: CaseRef }) {
  const inner = (
    <>
      {c.shipped_in_hero_app ? "✓ " : ""}
      {c.title}
    </>
  );
  if (c.case_id && c.shipped_in_hero_app) {
    return (
      <Link className={`${styles.caseChip} ${styles.caseChipHero}`} to={`/case/${c.case_id}`}>
        {inner}
      </Link>
    );
  }
  if (c.case_id) {
    return (
      <Link className={styles.caseChip} to={`/guide/library/${c.case_id}`}>
        {inner}
      </Link>
    );
  }
  return (
    <span className={`${styles.caseChip} ${c.shipped_in_hero_app ? styles.caseChipHero : ""}`}>{inner}</span>
  );
}

export function CurriculumMapView({ phases, branches, spineDomains, interestClusters }: Props) {
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(branches[0]?.id ?? null);
  const [selectedSpineDomain, setSelectedSpineDomain] = useState<string | null>(null);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [selectedInterestId, setSelectedInterestId] = useState<string | null>(null);
  const [expandedDomains, setExpandedDomains] = useState<Set<string>>(() => new Set());
  const [interestQuery, setInterestQuery] = useState("");
  const [openClusters, setOpenClusters] = useState<Set<string>>(() => new Set());

  const selectedBranch = branches.find((b) => b.id === selectedBranchId) ?? null;

  const highlightDomains = useMemo(() => {
    if (selectedSpineDomain) return new Set([selectedSpineDomain]);
    if (selectedBranch) return new Set(selectedBranch.acton_domains);
    return new Set<string>();
  }, [selectedBranch, selectedSpineDomain]);

  const interestDomains = useMemo(() => {
    const all = interestClusters.flatMap((c) => c.domains);
    const byBranch = selectedBranchId ? all.filter((d) => d.math_branches.includes(selectedBranchId)) : all;
    const q = interestQuery.trim().toLowerCase();
    if (!q) return byBranch;
    return byBranch.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.cluster.toLowerCase().includes(q) ||
        (d.one_line || "").toLowerCase().includes(q) ||
        d.careers.some((c) => c.title.toLowerCase().includes(q)),
    );
  }, [interestClusters, selectedBranchId, interestQuery]);

  const interestsByCluster = useMemo(() => {
    const map = new Map<string, InterestDomain[]>();
    for (const d of interestDomains) {
      const list = map.get(d.cluster) || [];
      list.push(d);
      map.set(d.cluster, list);
    }
    return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [interestDomains]);

  const selectedInterest = interestDomains.find((d) => d.id === selectedInterestId) ?? null;

  const selectedSkill = useMemo(() => {
    if (!selectedSkillId) return null;
    for (const dom of spineDomains) {
      for (const g of dom.groups) {
        const sk = g.skills.find((s) => s.id === selectedSkillId);
        if (sk) return { skill: sk, domain: dom.domain, group: g.group };
      }
    }
    return null;
  }, [selectedSkillId, spineDomains]);

  const phasesWithBranches = useMemo(() => {
    const byPhase = new Map<number, Branch[]>();
    for (const b of branches) {
      const list = byPhase.get(b.phase) || [];
      list.push(b);
      byPhase.set(b.phase, list);
    }
    return (phases.length ? phases : [{ phase: 1, name: "Curriculum" }])
      .filter((p) => (byPhase.get(p.phase) || []).length > 0)
      .map((p) => ({ phase: p, branches: byPhase.get(p.phase) || [] }));
  }, [branches, phases]);

  const toggleDomain = (domain: string) => {
    setExpandedDomains((prev) => {
      const next = new Set(prev);
      if (next.has(domain)) next.delete(domain);
      else next.add(domain);
      return next;
    });
  };

  const onSelectBranch = (id: string) => {
    setSelectedBranchId(id);
    setSelectedSpineDomain(null);
    setSelectedSkillId(null);
    setSelectedInterestId(null);
  };

  const onSelectSpineDomain = (domain: string) => {
    setSelectedSpineDomain(domain);
    setSelectedSkillId(null);
    setExpandedDomains((prev) => new Set(prev).add(domain));
  };

  const spineForView = useMemo(() => {
    if (!selectedBranch?.acton_domains.length) return spineDomains;
    const scope = new Set(selectedBranch.acton_domains);
    return spineDomains.filter((d) => scope.has(d.domain));
  }, [selectedBranch, spineDomains]);

  return (
    <div className={styles.mapShell}>
      <div className={styles.mapLegend}>
        <span className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.ringHealthy}`} /> Skill covered (3+ cases)
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.ringThin}`} /> Thin (1–2 cases)
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.ringBare}`} /> Uncovered — needs a case + Khan sync
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.caseChip} ${styles.caseChipHero}`} style={{ padding: "2px 6px" }}>
            ✓ Hero
          </span>{" "}
          Shipped in Math Builder 2.0
        </span>
      </div>

      <section className={styles.branchRail} aria-label="Curriculum branch">
        {phasesWithBranches.map(({ phase, branches: phaseBranches }) => (
          <div key={phase.phase} className={styles.branchRailPhase}>
            <span className={styles.branchRailLabel}>
              Phase {phase.phase}
              <span className={styles.muted}> · {phase.name}</span>
            </span>
            <div className={styles.branchRailChips}>
              {phaseBranches.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className={b.id === selectedBranchId ? styles.branchChipOn : styles.branchChip}
                  onClick={() => onSelectBranch(b.id)}
                  title={`${b.band} · ${b.coverage.pct ?? "—"}% spine · ${b.hero_shipped_count} Hero`}
                >
                  {b.branch}
                  {b.hero_gap_count > 0 && <span className={styles.branchChipGap}> {b.hero_gap_count}</span>}
                </button>
              ))}
            </div>
          </div>
        ))}
      </section>

      {selectedBranch && (
        <details className={styles.flowDetails} open>
          <summary>Connection map — {selectedBranch.branch}</summary>
          <CurriculumFlowGraph
            branchLabel={selectedBranch.branch}
            actonDomains={selectedBranch.acton_domains}
            spineDomains={spineForView}
            interests={interestDomains}
            branchCases={selectedBranch.existing_cases || []}
            onPickInterest={(id) => setSelectedInterestId(id)}
            onPickSpineDomain={onSelectSpineDomain}
            onPickCase={(title) => {
              const owner = interestDomains.find((d) => d.cases.some((c) => c.title === title));
              if (owner) setSelectedInterestId(owner.id);
              const sk = spineDomains
                .flatMap((dom) => dom.groups.flatMap((g) => g.skills))
                .find((s) => s.cases.some((c) => c.title === title));
              if (sk) setSelectedSkillId(sk.id);
            }}
          />
        </details>
      )}

      <div className={styles.mapWorkspace}>
        <div className={styles.mapGrid}>
        <section className={styles.mapPanel} aria-label="Common Core math spine">
          <header className={styles.mapPanelHead}>
            <h2>Spine (Khan / Common Core)</h2>
            <p>
              {selectedBranch
                ? `Branch scope: ${selectedBranch.acton_domains.join(", ")}`
                : "Pick a branch above, then open domains for skills and cases."}
            </p>
          </header>
          <ul className={styles.spineList}>
            {spineForView.map((dom) => {
              const open = expandedDomains.has(dom.domain);
              const highlighted = highlightDomains.has(dom.domain);
              return (
                <li key={dom.domain} className={highlighted ? styles.spineRowHi : undefined}>
                  <div className={styles.spineRow}>
                    <button type="button" className={styles.spineToggle} onClick={() => toggleDomain(dom.domain)}>
                      {open ? "▾" : "▸"}
                    </button>
                    <MasteryRing pct={dom.pct} />
                    <button type="button" className={styles.spineDomainBtn} onClick={() => onSelectSpineDomain(dom.domain)}>
                      {dom.domain}
                    </button>
                    <span className={styles.spineMeta}>
                      {dom.n_covered}/{dom.n_skills}
                      {dom.uncovered > 0 && <span className={styles.heroGap}> · {dom.uncovered} open</span>}
                    </span>
                  </div>
                  {open && (
                    <ul className={styles.groupList}>
                      {dom.groups.map((g) => (
                        <li key={g.group}>
                          <div className={styles.groupHead}>
                            <span>{g.group}</span>
                            <span className={styles.muted}>
                              {g.n_covered}/{g.n_skills}
                            </span>
                          </div>
                          <ul className={styles.skillList}>
                            {g.skills.map((sk) => (
                              <li key={sk.id}>
                                <button
                                  type="button"
                                  className={
                                    selectedSkillId === sk.id ? styles.skillBtnOn : styles.skillBtn
                                  }
                                  onClick={() => setSelectedSkillId(sk.id)}
                                >
                                  <span
                                    className={`${styles.skillDot} ${
                                      sk.status === "healthy"
                                        ? styles.ringHealthy
                                        : sk.status === "thin"
                                          ? styles.ringThin
                                          : styles.ringBare
                                    }`}
                                  />
                                  {sk.label}
                                  <span className={styles.mono}>×{sk.n}</span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section className={styles.mapPanel} aria-label="Careers and interest domains">
          <header className={styles.mapPanelHead}>
            <h2>Careers &amp; interests</h2>
            <p>
              Phase 4 roots from <code>domains.json</code>
              {selectedBranch ? ` · filtered to “${selectedBranch.branch}”` : ""}.
            </p>
          </header>
          <label className={styles.interestSearch}>
            <span className={styles.muted}>Search interests &amp; careers</span>
            <input
              type="search"
              value={interestQuery}
              onChange={(e) => setInterestQuery(e.target.value)}
              placeholder="e.g. epidemiology, pilot, stats…"
            />
          </label>
          <p className={styles.muted}>
            {interestDomains.length} domain{interestDomains.length === 1 ? "" : "s"}
            {selectedBranch ? ` for ${selectedBranch.branch}` : " (all branches)"}
          </p>
          <ul className={styles.interestList}>
            {interestsByCluster.map(([cluster, domains]) => {
              const open = openClusters.has(cluster) || interestQuery.length > 0;
              return (
                <li key={cluster} className={styles.clusterBlock}>
                  <button
                    type="button"
                    className={styles.clusterToggle}
                    onClick={() =>
                      setOpenClusters((prev) => {
                        const next = new Set(prev);
                        if (next.has(cluster)) next.delete(cluster);
                        else next.add(cluster);
                        return next;
                      })
                    }
                  >
                    {open ? "▾" : "▸"} {cluster}
                    <span className={styles.mono}> ({domains.length})</span>
                  </button>
                  {open &&
                    domains.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        className={selectedInterestId === d.id ? styles.interestCardOn : styles.interestCard}
                        onClick={() => setSelectedInterestId(d.id)}
                      >
                        <span className={styles.interestName}>{d.name}</span>
                        <span className={styles.interestMeta}>
                          {d.authoring_priority === "HIGH" && <span className={styles.pillFlag}> HIGH</span>}
                          <span className={styles.mono}>
                            {" "}
                            · {d.cases.length} cases · {d.n_signature_skills} signature skills
                            {(d.n_uncovered_signature_skills ?? 0) > 0 && (
                              <span className={styles.heroGap}> · {d.n_uncovered_signature_skills} uncovered</span>
                            )}
                          </span>
                        </span>
                        {d.one_line && <span className={styles.interestLine}>{d.one_line}</span>}
                      </button>
                    ))}
                </li>
              );
            })}
          </ul>
        </section>
        </div>

      <aside className={styles.mapDetailSticky}>
        {selectedSkill ? (
          <>
            <h3>
              {selectedSkill.skill.label}
              <span className={styles.muted}>
                {" "}
                · {selectedSkill.domain} / {selectedSkill.group}
              </span>
            </h3>
            <p className={styles.blockSub}>
              Corpus cases tagging this spine skill (<code>covered_by[]</code>). Pair with Khan lessons in-case.
            </p>
            <div className={styles.caseChipRow}>
              {selectedSkill.skill.cases.length === 0 ? (
                <span className={styles.pillFlag}>No case yet — authoring gap</span>
              ) : (
                selectedSkill.skill.cases.map((c) => <CaseChip key={c.title} c={c} />)
              )}
            </div>
          </>
        ) : selectedInterest ? (
          <>
            <h3>{selectedInterest.name}</h3>
            {selectedInterest.why_it_engages && <p className={styles.branchDesc}>{selectedInterest.why_it_engages}</p>}
            {(selectedInterest.signature_skills?.length ?? 0) > 0 && (
              <>
                <h4 className={styles.touchLabel}>Signature spine skills</h4>
                <ul className={styles.sigSkillList}>
                  {selectedInterest.signature_skills!.map((s) => (
                    <li key={s.id}>
                      <button type="button" className={styles.skillBtn} onClick={() => setSelectedSkillId(s.id)}>
                        {s.label}
                        {s.domain && <span className={styles.muted}> · {s.domain}</span>}
                        {s.n != null && <span className={styles.mono}> · n={s.n}</span>}
                        {s.uncovered && <span className={styles.pillFlag}> uncovered</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <h4 className={styles.touchLabel}>Careers</h4>
            <ul className={styles.careerList}>
              {selectedInterest.careers.map((c) => (
                <li key={c.title}>
                  <strong>{c.title}</strong>
                  {c.math_used && <p>{c.math_used}</p>}
                  {c.entry_path && <p className={styles.muted}>{c.entry_path}</p>}
                </li>
              ))}
            </ul>
            <h4 className={styles.touchLabel}>Cases in this interest</h4>
            <div className={styles.caseChipRow}>
              {selectedInterest.cases.map((c) => (
                <CaseChip key={c.title} c={c} />
              ))}
            </div>
          </>
        ) : selectedBranch ? (
          <>
            <h3>{selectedBranch.branch}</h3>
            {selectedBranch.description && <p className={styles.branchDesc}>{selectedBranch.description}</p>}
            <p className={styles.blockSub}>
              <strong>{selectedBranch.coverage.pct ?? "—"}%</strong> spine (
              {selectedBranch.coverage.n_covered}/{selectedBranch.coverage.n_skills} skills) ·{" "}
              {selectedBranch.hero_shipped_count} Hero · {interestDomains.length} interest domains
            </p>
            <div className={styles.branchFlags}>
              {selectedBranch.case_starved && <span className={styles.pillFlag}>case-starved</span>}
              {selectedBranch.domain_starved && <span className={styles.pillWarn}>domain-starved</span>}
              {selectedBranch.hero_gap_count > 0 && (
                <span className={styles.pillWarn}>{selectedBranch.hero_gap_count} hero gap</span>
              )}
            </div>
            {selectedBranch.acton_domains.length > 0 && (
              <>
                <div className={styles.touchLabel}>Spine domains</div>
                <div className={styles.branchDomains}>
                  {selectedBranch.acton_domains.map((d) => (
                    <button
                      key={d}
                      type="button"
                      className={styles.domainChip}
                      onClick={() => onSelectSpineDomain(d)}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </>
            )}
            {(selectedBranch.existing_cases?.length ?? 0) > 0 && (
              <>
                <div className={styles.touchLabel}>Branch corpus cases</div>
                <div className={styles.caseChipRow}>
                  {selectedBranch.existing_cases!.map((c) => (
                    <CaseChip key={c.title} c={c} />
                  ))}
                </div>
              </>
            )}
            <p className={styles.muted}>Select a spine skill or interest for more detail.</p>
          </>
        ) : (
          <p className={styles.muted}>Select a branch, spine skill, or interest domain to see cases and careers.</p>
        )}
      </aside>
      </div>
    </div>
  );
}