import type { FlashcardRecord } from "../../types/user";

export const DEFAULT_SR_INTERVALS = [1, 3, 7, 14, 30] as const;

export type ReviewRating = "again" | "hard" | "good" | "easy";

export function scheduleNextFlashcardReview(
  card: FlashcardRecord,
  rating: ReviewRating,
  customIntervals: readonly number[] = DEFAULT_SR_INTERVALS,
  nowMs: number = Date.now()
): FlashcardRecord {
  const intervals = customIntervals.length ? customIntervals : DEFAULT_SR_INTERVALS;
  let reps = card.repetitions;
  let ease = card.easeFactor;
  let intervalDays = card.intervalDays;

  if (rating === "again") {
    reps = 0;
    intervalDays = intervals[0] ?? 1;
    ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
  } else if (rating === "hard") {
    reps = Math.max(1, reps);
    intervalDays = Math.max(1, Math.min(365, Math.round(intervalDays * 1.2)));
    ease = Math.max(1.3, Number((ease - 0.1).toFixed(2)));
  } else if (rating === "good") {
    if (reps < intervals.length) {
      intervalDays = intervals[reps] ?? 1;
    } else {
      intervalDays = Math.min(365, Math.round(intervalDays * ease));
    }
    reps += 1;
  } else {
    // easy
    if (reps < intervals.length - 1) {
      intervalDays = intervals[reps + 1] ?? 7;
    } else {
      intervalDays = Math.min(365, Math.round(intervalDays * (ease + 0.3)));
    }
    reps += 1;
    ease = Math.min(5.0, Number((ease + 0.15).toFixed(2)));
  }

  const clampedDays = Math.max(1, Math.min(365, intervalDays));
  const nextReviewAt = nowMs + clampedDays * 86_400_000;

  return {
    ...card,
    repetitions: reps,
    easeFactor: ease,
    intervalDays: clampedDays,
    lastReviewedAt: nowMs,
    nextReviewAt,
  };
}

export function getDueFlashcards(cards: FlashcardRecord[], nowMs: number = Date.now()): FlashcardRecord[] {
  return cards.filter((c) => c.nextReviewAt <= nowMs).sort((a, b) => a.nextReviewAt - b.nextReviewAt);
}
