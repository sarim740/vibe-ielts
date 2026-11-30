/**
 * Official IELTS Calculators & Conversion Algorithms
 * Source: Vibe IELTS UAE Developer Specification (Page 13, Notes [3] & [4])
 */

/**
 * Calculates the IELTS Overall Band Score using official rounding rules:
 * - Average the 4 skill scores.
 * - If the fractional part is < 0.25, round down to whole band.
 * - If the fractional part is >= 0.25 and < 0.75, round to the half band (.5).
 * - If the fractional part is >= 0.75, round up to next whole band.
 * Examples:
 * 6.5, 6.5, 6.0, 6.0 = 6.25 -> 6.5
 * 7.0, 7.0, 6.5, 6.5 = 6.75 -> 7.0
 * 6.0, 6.0, 6.0, 6.5 = 6.125 -> 6.0
 */
export function calculateIeltsOverallBand(
  listening: number,
  reading: number,
  writing: number,
  speaking: number
): { overall: number; rawAverage: number } {
  const sum = listening + reading + writing + speaking;
  const rawAverage = sum / 4;
  const whole = Math.floor(rawAverage);
  const fraction = Number((rawAverage - whole).toFixed(3));

  let roundedFraction = 0;
  if (fraction >= 0.75) {
    roundedFraction = 1.0;
  } else if (fraction >= 0.25) {
    roundedFraction = 0.5;
  } else {
    roundedFraction = 0.0;
  }

  const overall = whole + roundedFraction;
  return {
    overall: Math.min(9.0, Math.max(0, overall)),
    rawAverage: Number(rawAverage.toFixed(2)),
  };
}

/**
 * Converts individual IELTS General Training scores to Canadian Language Benchmarks (CLB)
 * Official IRCC Equivalency Table:
 */
export function getListeningClb(score: number): { clb: number | string; label: string } {
  if (score >= 8.5) return { clb: 10, label: "CLB 10+" };
  if (score >= 8.0) return { clb: 9, label: "CLB 9" };
  if (score >= 7.5) return { clb: 8, label: "CLB 8" };
  if (score >= 6.0) return { clb: 7, label: "CLB 7" };
  if (score >= 5.5) return { clb: 6, label: "CLB 6" };
  if (score >= 5.0) return { clb: 5, label: "CLB 5" };
  if (score >= 4.5) return { clb: 4, label: "CLB 4" };
  return { clb: "<4", label: "Below CLB 4" };
}

export function getReadingClb(score: number): { clb: number | string; label: string } {
  if (score >= 8.0) return { clb: 10, label: "CLB 10+" };
  if (score >= 7.0) return { clb: 9, label: "CLB 9" };
  if (score >= 6.5) return { clb: 8, label: "CLB 8" };
  if (score >= 6.0) return { clb: 7, label: "CLB 7" };
  if (score >= 5.0) return { clb: 6, label: "CLB 6" };
  if (score >= 4.0) return { clb: 5, label: "CLB 5" };
  if (score >= 3.5) return { clb: 4, label: "CLB 4" };
  return { clb: "<4", label: "Below CLB 4" };
}

export function getWritingClb(score: number): { clb: number | string; label: string } {
  if (score >= 7.5) return { clb: 10, label: "CLB 10+" };
  if (score >= 7.0) return { clb: 9, label: "CLB 9" };
  if (score >= 6.5) return { clb: 8, label: "CLB 8" };
  if (score >= 6.0) return { clb: 7, label: "CLB 7" };
  if (score >= 5.5) return { clb: 6, label: "CLB 6" };
  if (score >= 5.0) return { clb: 5, label: "CLB 5" };
  if (score >= 4.0) return { clb: 4, label: "CLB 4" };
  return { clb: "<4", label: "Below CLB 4" };
}

export function getSpeakingClb(score: number): { clb: number | string; label: string } {
  if (score >= 7.5) return { clb: 10, label: "CLB 10+" };
  if (score >= 7.0) return { clb: 9, label: "CLB 9" };
  if (score >= 6.5) return { clb: 8, label: "CLB 8" };
  if (score >= 6.0) return { clb: 7, label: "CLB 7" };
  if (score >= 5.5) return { clb: 6, label: "CLB 6" };
  if (score >= 5.0) return { clb: 5, label: "CLB 5" };
  if (score >= 4.0) return { clb: 4, label: "CLB 4" };
  return { clb: "<4", label: "Below CLB 4" };
}

export interface ClbResult {
  listening: { clb: number | string; label: string };
  reading: { clb: number | string; label: string };
  writing: { clb: number | string; label: string };
  speaking: { clb: number | string; label: string };
  isAllClb7: boolean;
  isAllClb9: boolean;
  isAllClb10: boolean;
}

export function calculateOverallClb(
  listening: number,
  reading: number,
  writing: number,
  speaking: number
): ClbResult {
  const l = getListeningClb(listening);
  const r = getReadingClb(reading);
  const w = getWritingClb(writing);
  const s = getSpeakingClb(speaking);

  const isNumeric = (v: number | string): v is number => typeof v === "number";

  const isAllClb7 =
    isNumeric(l.clb) && l.clb >= 7 &&
    isNumeric(r.clb) && r.clb >= 7 &&
    isNumeric(w.clb) && w.clb >= 7 &&
    isNumeric(s.clb) && s.clb >= 7;

  const isAllClb9 =
    isNumeric(l.clb) && l.clb >= 9 &&
    isNumeric(r.clb) && r.clb >= 9 &&
    isNumeric(w.clb) && w.clb >= 9 &&
    isNumeric(s.clb) && s.clb >= 9;

  const isAllClb10 =
    isNumeric(l.clb) && l.clb >= 10 &&
    isNumeric(r.clb) && r.clb >= 10 &&
    isNumeric(w.clb) && w.clb >= 10 &&
    isNumeric(s.clb) && s.clb >= 10;

  return {
    listening: l,
    reading: r,
    writing: w,
    speaking: s,
    isAllClb7,
    isAllClb9,
    isAllClb10,
  };
}
