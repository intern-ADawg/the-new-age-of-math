import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import styles from "./CaseDesk.module.css";

export function PublishedCase({ id, title }: { id: string; title: string }) {
  const [html, setHtml] = useState("");
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let live = true;
    setHtml("");
    setMissing(false);
    api<{ html: string }>(`/api/desk/case-page/${id}`)
      .then((page) => {
        if (!live) return;
        if (!page.html) setMissing(true);
        else setHtml(page.html);
      })
      .catch(() => {
        if (live) setMissing(true);
      });
    return () => {
      live = false;
    };
  }, [id]);

  if (missing) return <p className={styles.lede}>The published page is not on file.</p>;
  if (!html) return <p className={styles.lede}>Loading the case…</p>;
  return (
    <iframe
      className={styles.caseFrame}
      title={title}
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
      srcDoc={html}
    />
  );
}
