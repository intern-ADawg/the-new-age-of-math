import { useCallback, useEffect, useMemo, useState } from "react";
import styles from "../../pages/guide/GuideCurriculum.module.css";

type CaseRef = { title: string; case_id: string | null };

type SignatureSkill = { id: string; label: string; domain: string | null };

type InterestPick = {
  id: string;
  name: string;
  cases: CaseRef[];
  signature_skills?: SignatureSkill[];
};

type SpineDomainPick = {
  domain: string;
  groups: { skills: { cases: CaseRef[] }[] }[];
};

type Props = {
  branchLabel: string;
  actonDomains: string[];
  spineDomains: SpineDomainPick[];
  interests: InterestPick[];
  branchCases: CaseRef[];
  onPickInterest: (id: string) => void;
  onPickSpineDomain: (domain: string) => void;
  onPickCase?: (title: string) => void;
};

const COL_W = { branch: 168, spine: 228, interest: 292, cases: 312 };
const GAP = 36;
const COL = {
  branch: 20,
  spine: 20 + COL_W.branch + GAP,
  interest: 20 + COL_W.branch + GAP + COL_W.spine + GAP,
  cases: 20 + COL_W.branch + GAP + COL_W.spine + GAP + COL_W.interest + GAP,
};
const W = COL.cases + COL_W.cases + 20;

const NODE_H = 46;
const ROW_GAP = 12;
const TOP = 44;
const BOTTOM_PAD = 28;

const N = {
  branch: "branch",
  spine: (d: string) => `spine:${d}`,
  interest: (id: string) => `interest:${id}`,
  case: (t: string) => `case:${t}`,
};

type Focus =
  | { kind: "branch" }
  | { kind: "spine"; key: string }
  | { kind: "interest"; key: string }
  | { kind: "case"; key: string };

type GraphEdge = { id: string; from: string; to: string };

function caseTitlesForDomain(dom: SpineDomainPick): Set<string> {
  const set = new Set<string>();
  for (const g of dom.groups || []) {
    for (const sk of g.skills || []) {
      for (const c of sk.cases || []) set.add(c.title);
    }
  }
  return set;
}

function interestLinksSpine(
  interest: InterestPick,
  domain: string,
  domainCases: Set<string>,
): boolean {
  if (interest.signature_skills?.some((s) => s.domain === domain)) return true;
  return interest.cases.some((c) => domainCases.has(c.title));
}

function buildSemanticEdges(
  actonDomains: string[],
  interests: InterestPick[],
  caseRows: CaseRef[],
  domainCasesMap: Map<string, Set<string>>,
): GraphEdge[] {
  const edges: GraphEdge[] = [];
  const caseInGraph = new Set(caseRows.map((c) => c.title));

  for (const dom of actonDomains) {
    const dc = domainCasesMap.get(dom) || new Set();
    edges.push({ id: `e:branch-spine:${dom}`, from: N.branch, to: N.spine(dom) });

    for (const int of interests) {
      if (!interestLinksSpine(int, dom, dc)) continue;
      edges.push({ id: `e:spine-int:${dom}:${int.id}`, from: N.spine(dom), to: N.interest(int.id) });
      edges.push({ id: `e:branch-int:${int.id}`, from: N.branch, to: N.interest(int.id) });
    }

    for (const title of dc) {
      if (caseInGraph.has(title)) {
        edges.push({ id: `e:spine-case:${dom}:${title}`, from: N.spine(dom), to: N.case(title) });
      }
    }
  }

  for (const int of interests) {
    for (const c of int.cases) {
      if (caseInGraph.has(c.title)) {
        edges.push({ id: `e:int-case:${int.id}:${c.title}`, from: N.interest(int.id), to: N.case(c.title) });
      }
    }
  }

  return edges;
}

function walkEdges(
  start: string,
  edges: GraphEdge[],
  dir: "up" | "down",
): { nodes: Set<string>; edgeIds: Set<string> } {
  const nodes = new Set<string>([start]);
  const edgeIds = new Set<string>();
  const queue = [start];
  while (queue.length) {
    const n = queue.pop()!;
    for (const e of edges) {
      if (dir === "down" && e.from === n && !nodes.has(e.to)) {
        nodes.add(e.to);
        edgeIds.add(e.id);
        queue.push(e.to);
      }
      if (dir === "up" && e.to === n && !nodes.has(e.from)) {
        nodes.add(e.from);
        edgeIds.add(e.id);
        queue.push(e.from);
      }
    }
  }
  return { nodes, edgeIds };
}

function highlightForFocus(focus: Focus | null, edges: GraphEdge[]): { nodes: Set<string>; edgeIds: Set<string> } {
  const allNodes = new Set<string>();
  const allEdgeIds = new Set<string>();
  for (const e of edges) {
    allNodes.add(e.from);
    allNodes.add(e.to);
    allEdgeIds.add(e.id);
  }

  if (!focus || focus.kind === "branch") {
    return { nodes: allNodes, edgeIds: allEdgeIds };
  }

  const start =
    focus.kind === "spine"
      ? N.spine(focus.key)
      : focus.kind === "interest"
        ? N.interest(focus.key)
        : N.case(focus.key);

  const up = walkEdges(start, edges, "up");
  const down = walkEdges(start, edges, "down");
  const nodes = new Set([...up.nodes, ...down.nodes]);
  const edgeIds = new Set([...up.edgeIds, ...down.edgeIds]);
  return { nodes, edgeIds };
}

function FlowNode({
  x,
  y,
  w,
  h,
  label,
  rectClass,
  hi,
  dim,
  onClick,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  rectClass: string;
  hi?: boolean;
  dim?: boolean;
  onClick?: () => void;
}) {
  const rectClasses = [rectClass, hi ? styles.flowNodeHi : "", dim ? styles.flowNodeDim : ""].filter(Boolean).join(" ");
  return (
    <g className={onClick ? styles.flowNodeClick : undefined} onClick={onClick}>
      <title>{label}</title>
      <rect x={x} y={y - h / 2} width={w} height={h} rx={6} className={rectClasses} />
      <foreignObject x={x + 6} y={y - h / 2 + 5} width={w - 12} height={h - 10}>
        <div className={styles.flowNodeLabel}>{label}</div>
      </foreignObject>
    </g>
  );
}

export function CurriculumFlowGraph({
  branchLabel,
  actonDomains,
  spineDomains,
  interests,
  branchCases,
  onPickInterest,
  onPickSpineDomain,
  onPickCase,
}: Props) {
  const [focus, setFocus] = useState<Focus | null>(null);

  useEffect(() => {
    setFocus(null);
  }, [branchLabel, actonDomains.join("|")]);

  const domainCasesMap = useMemo(() => {
    const m = new Map<string, Set<string>>();
    for (const dom of spineDomains) m.set(dom.domain, caseTitlesForDomain(dom));
    return m;
  }, [spineDomains]);

  const layout = useMemo(() => {
    const spineRows = actonDomains;
    const intRows = [...interests].sort((a, b) => b.cases.length - a.cases.length).slice(0, 10);
    const caseRows = branchCases.slice(0, 12);
    const maxRows = Math.max(1, spineRows.length, intRows.length, caseRows.length);
    const plotH = maxRows * (NODE_H + ROW_GAP) - ROW_GAP;
    const height = TOP + plotH + BOTTOM_PAD;
    const semanticEdges = buildSemanticEdges(actonDomains, intRows, caseRows, domainCasesMap);
    return { spineRows, intRows, caseRows, height, maxRows, plotH, semanticEdges };
  }, [actonDomains, interests, branchCases, domainCasesMap]);

  const { nodes: activeNodes, edgeIds: activeEdgeIds } = useMemo(
    () => highlightForFocus(focus, layout.semanticEdges),
    [focus, layout.semanticEdges],
  );

  const dimming = focus !== null && focus.kind !== "branch";

  const yAt = (i: number, total: number) => {
    if (total <= 1) return TOP + layout.plotH / 2;
    const step = layout.plotH / (total - 1);
    return TOP + i * step;
  };

  const branchMidY = TOP + layout.plotH / 2;
  const spineRight = COL.spine + COL_W.spine;
  const interestRight = COL.interest + COL_W.interest;

  const edgeGeometry = useMemo(() => {
    const geom: { id: string; d: string }[] = [];
    layout.spineRows.forEach((dom, i) => {
      const y = yAt(i, layout.spineRows.length);
      geom.push({
        id: `e:branch-spine:${dom}`,
        d: `M ${COL.branch + COL_W.branch} ${branchMidY} C ${(COL.branch + COL_W.branch + COL.spine) / 2} ${branchMidY}, ${(COL.branch + COL_W.branch + COL.spine) / 2} ${y}, ${COL.spine} ${y}`,
      });
    });
    layout.intRows.forEach((int, i) => {
      const y = yAt(i, layout.intRows.length);
      const spineIdx = Math.min(i, layout.spineRows.length - 1);
      const spineY = yAt(spineIdx, layout.spineRows.length || 1);
      const dom = layout.spineRows[spineIdx];
      if (dom && interestLinksSpine(int, dom, domainCasesMap.get(dom) || new Set())) {
        geom.push({
          id: `e:spine-int:${dom}:${int.id}`,
          d: `M ${spineRight} ${spineY} C ${(spineRight + COL.interest) / 2} ${spineY}, ${(spineRight + COL.interest) / 2} ${y}, ${COL.interest} ${y}`,
        });
      }
      const linked = layout.spineRows.some((dom) =>
        interestLinksSpine(int, dom, domainCasesMap.get(dom) || new Set()),
      );
      if (linked) {
        geom.push({
          id: `e:branch-int:${int.id}`,
          d: `M ${COL.branch + COL_W.branch} ${branchMidY} C ${(COL.branch + COL_W.branch + COL.interest) / 2} ${branchMidY}, ${(COL.branch + COL_W.branch + COL.interest) / 2} ${y}, ${COL.interest} ${y}`,
        });
      }
    });
    layout.caseRows.forEach((c, i) => {
      const y = yAt(i, layout.caseRows.length);
      const intIdx = layout.intRows.findIndex((int) => int.cases.some((x) => x.title === c.title));
      if (intIdx >= 0) {
        const intY = yAt(intIdx, layout.intRows.length);
        const int = layout.intRows[intIdx];
        geom.push({
          id: `e:int-case:${int.id}:${c.title}`,
          d: `M ${interestRight} ${intY} C ${(interestRight + COL.cases) / 2} ${intY}, ${(interestRight + COL.cases) / 2} ${y}, ${COL.cases} ${y}`,
        });
      }
      for (const dom of layout.spineRows) {
        if ((domainCasesMap.get(dom) || new Set()).has(c.title)) {
          const si = layout.spineRows.indexOf(dom);
          const spineY = yAt(si, layout.spineRows.length);
          geom.push({
            id: `e:spine-case:${dom}:${c.title}`,
            d: `M ${spineRight} ${spineY} C ${(spineRight + COL.cases) / 2} ${spineY}, ${(spineRight + COL.cases) / 2} ${y}, ${COL.cases} ${y}`,
          });
        }
      }
    });
    return geom;
  }, [layout, branchMidY, domainCasesMap]);

  const pick = useCallback(
    (next: Focus) => {
      setFocus((prev) => {
        if (next.kind === "branch" && prev?.kind === "branch") return null;
        if (
          prev &&
          "key" in next &&
          "key" in prev &&
          prev.kind === next.kind &&
          prev.key === next.key
        ) {
          return null;
        }
        return next;
      });
      if (next.kind === "spine") onPickSpineDomain(next.key);
      if (next.kind === "interest") onPickInterest(next.key);
      if (next.kind === "case") onPickCase?.(next.key);
    },
    [onPickSpineDomain, onPickInterest, onPickCase],
  );

  const nodeActive = (id: string) => !dimming || activeNodes.has(id);
  const edgeActive = (id: string) => activeEdgeIds.has(id);

  return (
    <nav className={styles.flowWrap}>
      <p className={styles.flowSub}>
        Click a node to <strong>highlight its pathway</strong> (branch → spine → interest → case). Click again to
        clear.
      </p>
      <svg viewBox={`0 0 ${W} ${layout.height}`} className={styles.flowSvg} role="img" aria-label="Curriculum flow">
        <text x={COL.branch} y={22} className={styles.flowColLabel}>
          Branch
        </text>
        <text x={COL.spine} y={22} className={styles.flowColLabel}>
          Spine
        </text>
        <text x={COL.interest} y={22} className={styles.flowColLabel}>
          Careers / interests
        </text>
        <text x={COL.cases} y={22} className={styles.flowColLabel}>
          Cases
        </text>
        {edgeGeometry.map((e) => (
          <path
            key={e.id}
            d={e.d}
            className={`${styles.flowEdge} ${edgeActive(e.id) ? styles.flowEdgeHi : dimming ? styles.flowEdgeDim : ""}`}
            fill="none"
          />
        ))}
        <FlowNode
          x={COL.branch}
          y={branchMidY}
          w={COL_W.branch}
          h={NODE_H}
          label={branchLabel}
          rectClass={styles.flowNodeBranch}
          hi={activeNodes.has(N.branch) && dimming}
          dim={dimming && !activeNodes.has(N.branch)}
          onClick={() => pick({ kind: "branch" })}
        />
        {layout.spineRows.map((label, i) => {
          const y = yAt(i, layout.spineRows.length);
          const id = N.spine(label);
          return (
            <FlowNode
              key={label}
              x={COL.spine}
              y={y}
              w={COL_W.spine}
              h={NODE_H}
              label={label}
              rectClass={styles.flowNodeSpine}
              hi={nodeActive(id) && dimming}
              dim={dimming && !activeNodes.has(id)}
              onClick={() => pick({ kind: "spine", key: label })}
            />
          );
        })}
        {layout.intRows.map((row, i) => {
          const y = yAt(i, layout.intRows.length);
          const id = N.interest(row.id);
          return (
            <FlowNode
              key={row.id}
              x={COL.interest}
              y={y}
              w={COL_W.interest}
              h={NODE_H}
              label={row.name}
              rectClass={styles.flowNodeInterest}
              hi={nodeActive(id) && dimming}
              dim={dimming && !activeNodes.has(id)}
              onClick={() => pick({ kind: "interest", key: row.id })}
            />
          );
        })}
        {layout.caseRows.map((c, i) => {
          const y = yAt(i, layout.caseRows.length);
          const id = N.case(c.title);
          return (
            <FlowNode
              key={c.title}
              x={COL.cases}
              y={y}
              w={COL_W.cases}
              h={NODE_H}
              label={c.title}
              rectClass={styles.flowNodeCase}
              hi={nodeActive(id) && dimming}
              dim={dimming && !activeNodes.has(id)}
              onClick={() => pick({ kind: "case", key: c.title })}
            />
          );
        })}
      </svg>
      {(actonDomains.length > 0 ||
        interests.length > layout.intRows.length ||
        branchCases.length > layout.caseRows.length) && (
        <p className={styles.muted}>
          {layout.intRows.length} interests · {layout.caseRows.length} cases shown in graph — full lists below. Scroll
          horizontally if needed.
        </p>
      )}
    </nav>
  );
}