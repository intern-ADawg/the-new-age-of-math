/** Dilemma copy — corpus options A/B (readmodel airplane-manufacturer). */

export const AIRPLANE_MANUFACTURER_PRIMARY_METRIC = "Cutting efficiency: minutes of laser cutting time per square meter of finished part (lower is better).";

export const AIRPLANE_MANUFACTURER_CONTEXT = "A contract shop must pitch one part family to an airplane manufacturer. Laser cutting minutes per square meter of finished part is the efficiency metric.";

export const AIRPLANE_MANUFACTURER_NOT_DECIDING = "You are not picking raw feedstock yet — you are naming what the metric measures and what each pitch optimizes.";

export const AIRPLANE_MANUFACTURER_DECISION_QUESTION = "Which pitch should the shop lead with when cutting efficiency per finished square meter is the governing metric?";

export const AIRPLANE_MANUFACTURER_DESIGN_QUESTION = "What would you need to measure on each part so the disk versus O-ring comparison is fair?";

export const AIRPLANE_MANUFACTURER_OPTION_A_INSIGHT = "Pitch to produce turbine disks — commits to disk geometry and kerf patterns before comparing O-ring layouts.";

export const AIRPLANE_MANUFACTURER_OPTION_B_INSIGHT = "Pitch to produce inlet O-rings — commits to ring perimeter cuts before comparing disk plate areas.";

export const AIRPLANE_MANUFACTURER_STAKES_MATH =
  "The graded margin compares laser minutes per finished square meter under shop capacity constraints. The pitch lead must defend which part family is fair to quote before the 19.4% efficiency gap erodes the bid.";
