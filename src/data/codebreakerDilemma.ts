/**
 * London's stake vs James's design task — Dilemma tab copy for Codebreaker.
 * Grounded in corpus Background; does not state which cipher wins (D8 is notebook work).
 */

/** How London framed this decision in the authorizing cable (graded metric, not keyspace theater). */
export const CODEBREAKER_LONDON_CONTEXT =
  "London authorized leaning harder on Klaus and put the failure mode in writing: a message that arrives wrong ends the operation — not a message that is eventually guessed. In six months of drops, no adversary has been brute-forcing keys. Charmichael must optimize what London asked for on the page.";

/** What Charmichael is not asking Klaus to become overnight. */
export const CODEBREAKER_KLAUS_CONTEXT =
  "Klaus is not a trained cryptographer. He encodes by hand, under time pressure, sometimes in low light, with no practice runs and no way to know he miscopied a character without risking another face-to-face contact — exactly what handwritten codes are meant to reduce.";

/** D1–D3 versus D7 — both are real; D8 names which governs London's standard. */
export const CODEBREAKER_METRIC_LAYERS =
  "Deliverables D1–D3 count how hard each cipher is to guess in one blind try. D7 counts how likely Klaus is to transcribe an entire ciphertext with zero character errors using Appendix D Convention 4. London's written standard for this decision is the zero-error transcription probability — not keyspace size alone.";

export const CODEBREAKER_NOT_DECIDING =
  "You are not deciding whether Berlin is dismantled tonight, whether Klaus stays safe, or which cipher wins before you complete D1–D8. Appendix C fixes the two messages; Convention 4 fixes the per-character error rate. D8 asks you to defend which single metric answers London's question — you do not pick A or B on the dilemma tab alone.";

export const CODEBREAKER_DECISION_QUESTION =
  "Should Agent 008 encrypt dead-drop traffic with Klaus using the Alphanumeric Cipher (letter-value × secret multiplier) or the Circle Shift Cipher (every-third-letter transposition)? London judges the choice on the probability Klaus's handwritten cipher text reaches Charmichael with zero errors under Convention 4 — not on theoretical keyspace alone.";

export const CODEBREAKER_DESIGN_QUESTION =
  "You are James Charmichael. Klaus must execute whichever cipher you choose by hand, without training. Your job is to compute D1–D8, show both ciphers can encode Appendix C, and in D8 name which number answers London's written standard and why the other remains context.";

export const CODEBREAKER_STAKES_MATH =
  "Operationally it is a spy thriller. Statistically it is defensibility under constraint: Klaus has a fixed per-character error rate, two messages to encode, and no feedback loop if a digit or separator is wrong. A recommendation London can defend must separate enormous blind-guess keyspace from the handwriting budget Klaus can actually spend before the first miscopy.";

export const CODEBREAKER_OPTION_A_INSIGHT =
  "Best when you weigh a substitution track Klaus can read from a table — accepting longer ciphertext and more handwritten characters per message under Convention 2.";

export const CODEBREAKER_OPTION_B_INSIGHT =
  "Best when you prioritize a transposition rule that can yield shorter ciphertext — accepting a smaller structural keyspace and the circle-step coverage caveats in the facilitator notes.";

export const CODEBREAKER_WHY_MATH_MATTERS = [
  "If the insight London needs is “will this ciphertext arrive error-free,” D7 and Convention 4 belong in the notebook before anyone treats D3 as the decision.",
  "If the insight is “how much must Klaus physically write under pressure,” D4–D6 and the bar graph feed D7 — keyspace bits do not replace that arithmetic.",
  "D8 forces an explicit choice of governing metric; the dilemma tab only records which cipher you are leaning toward for the studio discussion.",
] as const;