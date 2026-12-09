/** A story passes only with one narration file per beat and scenes that move. */

export type FilmGrade = {
  status: "pass" | "gap";
  detail: string;
};

export function gradeStoryFilm(input: {
  beats: number;
  clipNames: string[];
  animated: boolean;
}): FilmGrade {
  const clips = input.clipNames.filter((name) => /^overview-\d+\.mp3$/.test(name));
  if (clips.length < input.beats) {
    return {
      status: "gap",
      detail: `Narration is missing. ${clips.length} of ${input.beats} story beats have an mp3.`,
    };
  }
  if (!input.animated) {
    return {
      status: "gap",
      detail: "The scenes do not move. A still frame is not the story film.",
    };
  }
  return {
    status: "pass",
    detail: `${clips.length} narrated beats, and the scenes move with the voice.`,
  };
}

/** Motion class names the coach film must use. The stylesheet has to animate each one. */
export const COACH_MOTION = ["film-drift", "film-knock", "film-pulse"] as const;
