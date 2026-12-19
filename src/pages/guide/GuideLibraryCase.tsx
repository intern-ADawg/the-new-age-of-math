import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../../lib/api";
import type { ApprovedCase } from "../../components/guide/GuideCaseLibrary";
import styles from "./GuideLibraryCase.module.css";

export function GuideLibraryCase() {
  const { id = "" } = useParams();
  const [meta, setMeta] = useState<ApprovedCase | null>(null);
  const [html, setHtml] = useState("");
  const [err, setErr] = useState("");
  const [missingPage, setMissingPage] = useState(false);

  useEffect(() => {
    let live = true;
    setMeta(null);
    setHtml("");
    setErr("");
    setMissingPage(false);
    api<{ available: boolean; case: ApprovedCase | null }>(`/api/guide/case-library/${id}`)
      .then((out) => {
        if (!live) return;
        if (!out.case) {
          setErr("That case is not in the approved library.");
          return;
        }
        setMeta(out.case);
      })
      .catch((e: unknown) => {
        if (live) setErr(e instanceof Error ? e.message : "Could not load that case");
      });
    api<{ html: string }>(`/api/desk/case-page/${id}`)
      .then((page) => {
        if (!live) return;
        if (!page.html) setMissingPage(true);
        else setHtml(page.html);
      })
      .catch(() => {
        if (live) setMissingPage(true);
      });
    return () => {
      live = false;
    };
  }, [id]);

  if (err) {
    return (
      <div className={styles.page}>
        <p className={styles.err}>{err}</p>
        <p>
          <Link to="/guide#approved-case-library">← Approved case library</Link>
        </p>
      </div>
    );
  }

  if (!meta) {
    return (
      <div className={styles.page}>
        <p>Loading case…</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <p className={styles.kicker}>Approved case library</p>
      <h1>{meta.title}</h1>
      <p className={styles.sub}>
        {meta.id} · {meta.status}
        {meta.tier ? ` · ${meta.tier}` : ""}
        {meta.band.length ? ` · ${meta.band.join(", ")}` : ""}
        {meta.shipped_in_hero_app ? " · shipped in Hero 2.0" : " · library preview"}
      </p>
      {meta.domains_touched.length > 0 && (
        <p className={styles.sub}>{meta.domains_touched.join(" · ")}</p>
      )}
      <p className={styles.nav}>
        <Link to="/guide#approved-case-library">Guide operations</Link>
        {" · "}
        <Link to="/guide/curriculum">Curriculum map</Link>
        {meta.hero_route && meta.shipped_in_hero_app ? (
          <>
            {" · "}
            <Link to={meta.hero_route}>Open Hero route</Link>
          </>
        ) : null}
      </p>
      {html ? (
        <iframe
          className={styles.frame}
          title={meta.title}
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
          srcDoc={html}
        />
      ) : missingPage ? (
        <p className={styles.sub}>The published interactive page is not on file for this case.</p>
      ) : (
        <p className={styles.sub}>Loading the published page…</p>
      )}
    </div>
  );
}
