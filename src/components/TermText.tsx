import { Fragment, type ReactNode } from "react";
import { caseTermsFor, type CaseTerm } from "../data/caseTerms";
import { Term } from "./Term";
import { splitTermText } from "./termSplit";

export { splitTermText };

export function TermText({ text, terms }: { text: string; terms: CaseTerm[] }): ReactNode {
  const parts = splitTermText(text, terms);
  return (
    <>
      {parts.map((part, index) =>
        part.term ? (
          <Term key={`${part.term.label}-${index}`} entry={part.term}>
            {part.text}
          </Term>
        ) : (
          <Fragment key={`t-${index}`}>{part.text}</Fragment>
        ),
      )}
    </>
  );
}

export function CaseTerms({ caseId, text }: { caseId: string; text: string }): ReactNode {
  return <TermText text={text} terms={caseTermsFor(caseId)} />;
}

/** Citation line: wrap registered terms; otherwise keep a plain source link. */
export function CaseSourceLink({
  caseId,
  text,
  href,
}: {
  caseId: string;
  text: string;
  href: string;
}): ReactNode {
  const hasTerm = splitTermText(text, caseTermsFor(caseId)).some((part) => part.term);
  if (hasTerm) return <CaseTerms caseId={caseId} text={text} />;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {text}
    </a>
  );
}
