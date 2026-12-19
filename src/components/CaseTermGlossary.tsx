import { caseTermsFor } from "../data/caseTerms";
import { Term } from "./Term";

export function CaseTermGlossary({ caseId }: { caseId: string }) {
  const terms = caseTermsFor(caseId);
  if (terms.length === 0) return null;
  return (
    <div style={{ margin: "18px 0 8px" }}>
      <h3>Terms</h3>
      <p style={{ margin: "0 0 10px", fontSize: "0.88rem", color: "var(--sub)" }}>
        Hover a technical term for the definition. The link opens the source.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 14px" }}>
        {terms.map((term) => (
          <Term key={term.label} entry={term}>
            {term.label}
          </Term>
        ))}
      </div>
    </div>
  );
}
