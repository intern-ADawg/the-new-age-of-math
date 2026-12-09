/**
 * One sign-off after the findings. It is not a Tier 2 probe and it does not
 * clear a gap. Yes and Not yet are the only answers that count.
 */

export type SignAnswer = "yes" | "not-yet" | "unset";

export type HumanReview = {
  id: string;
  answer: SignAnswer;
  questions: string;
};

export function blankReview(id: string): HumanReview {
  return { id, answer: "unset", questions: "" };
}

/** An empty questions box does not block the sign-off. Unset does. */
export function reviewReady(review: HumanReview): boolean {
  return review.answer === "yes" || review.answer === "not-yet";
}
