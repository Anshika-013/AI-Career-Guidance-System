import type { Career, CareerDimensions, DimensionKey } from './supabase';
import { QUESTIONS } from './questions';

export const DIMENSIONS: DimensionKey[] = [
  'analytical',
  'creative',
  'social',
  'technical',
  'business',
];

export const DIMENSION_LABELS: Record<DimensionKey, string> = {
  analytical: 'Analytical',
  creative: 'Creative',
  social: 'Social',
  technical: 'Technical',
  business: 'Business',
};

/** Multi-select answers: question id -> array of selected option indexes. */
export type Answers = Record<string, number[]>;

/** Free-text "Other" answers: question id -> what the student typed. */
export type OtherText = Record<string, string>;

function bucketsZero(): Record<DimensionKey, number> {
  return { analytical: 0, creative: 0, social: 0, technical: 0, business: 0 };
}

/**
 * Compute a 0..1 score per dimension from multi-select answers.
 * score(d) = options picked that map to d / total options that map to d.
 */
export function computeScores(answers: Answers): CareerDimensions {
  const selected = bucketsZero();
  const available = bucketsZero();

  for (const q of QUESTIONS) {
    for (const opt of q.options) {
      if (opt.dimension) available[opt.dimension] += 1;
    }
    const picks = answers[q.id];
    if (picks && picks.length) {
      for (const idx of picks) {
        const opt = q.options[idx];
        if (opt?.dimension) selected[opt.dimension] += 1;
      }
    }
  }

  const scores = {} as CareerDimensions;
  for (const d of DIMENSIONS) {
    scores[d] = available[d] > 0 ? Math.min(1, selected[d] / available[d]) : 0;
  }
  return scores;
}

/**
 * Career categories the student directly picked in the "goal" question.
 * These get a large boost so a student who says "I want Software" sees
 * Software careers on top.
 */
export function pickedCareerHints(answers: Answers): string[] {
  const hints = new Set<string>();
  for (const q of QUESTIONS) {
    if (!q.options.some((o) => o.careerHints)) continue;
    const picks = answers[q.id];
    if (!picks) continue;
    for (const idx of picks) {
      const opt = q.options[idx];
      if (opt?.careerHints) opt.careerHints.forEach((h) => hints.add(h));
    }
  }
  return Array.from(hints);
}

export const GOAL_BOOST = 12; // percentage points added per direct career pick

/**
 * Match score: cosine similarity between the student's dimension scores and
 * the career's weight vector, mapped to 0..100, plus a boost when the student
 * directly picked this career category in the goal question.
 */
export function scoreCareer(
  scores: CareerDimensions,
  career: Career,
  careerHints: string[] = [],
): number {
  let dot = 0;
  let norm = 0;
  for (const d of DIMENSIONS) {
    dot += scores[d] * (career.weight[d] ?? 0);
    norm += (career.weight[d] ?? 0) ** 2;
  }
  const studentNorm = Math.sqrt(DIMENSIONS.reduce((a, d) => a + scores[d] ** 2, 0));
  const weightNorm = Math.sqrt(norm);
  let score = 0;
  if (studentNorm > 0 && weightNorm > 0) {
    const cosine = dot / (studentNorm * weightNorm);
    score = Math.max(0, Math.min(1, cosine)) * 100;
  }

  if (careerHints.includes(career.category)) {
    score = Math.min(100, score + GOAL_BOOST);
  }

  return Math.round(score);
}

export interface RankedCareer {
  career: Career;
  score: number;
}

export function rankCareers(
  scores: CareerDimensions,
  careers: Career[],
  careerHints: string[] = [],
): RankedCareer[] {
  return careers
    .map((career) => ({ career, score: scoreCareer(scores, career, careerHints) }))
    .sort((a, b) => b.score - a.score);
}

/** Returns the dominant dimension label for display. */
export function topDimension(scores: CareerDimensions): DimensionKey {
  return DIMENSIONS.reduce((best, d) => (scores[d] > scores[best] ? d : best), 'analytical');
}
