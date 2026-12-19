import { Link } from "react-router-dom";
import { useStudent } from "../lib/StudentContext";
import styles from "./DualRoleBar.module.css";

export function DualRoleBar() {
  const { isGuide: dual } = useStudent();

  if (!dual) return null;

  return (
    <div className={styles.bar} role="status">
      <span>
        You have <strong>Guide</strong> and <strong>Hero</strong> access on this account.
      </span>
      <span className={styles.links}>
        <Link to="/guide">Operations</Link>
        <Link to="/guide/curriculum">Curriculum map</Link>
        <Link to="/guide#approved-case-library">Case library</Link>
        <Link to="/home">Hero desk</Link>
      </span>
    </div>
  );
}