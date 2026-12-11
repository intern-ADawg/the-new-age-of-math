import type { ReactNode } from "react";
import { glossaryEntry, type GlossaryEntry } from "../data/glossary";
import styles from "./Term.module.css";

type Props = {
  id?: string;
  children?: ReactNode;
  entry?: GlossaryEntry;
};

/** Hover or keyboard-focus shows the case definition. The link opens the published source. */
export function Term({ id, children, entry }: Props) {
  const found = entry ?? (id ? glossaryEntry(id) : undefined);
  if (!found) return <>{children ?? id}</>;
  return (
    <a className={styles.term} href={found.href} target="_blank" rel="noopener noreferrer">
      {children ?? found.label}
      <span className={styles.tip} role="tooltip">
        {found.def}
        <span className={styles.tipGo}>Open the source →</span>
      </span>
    </a>
  );
}
