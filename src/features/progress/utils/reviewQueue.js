import { CARDS } from "../../vocabulary/index.js";
import { toDayKey } from "../../../utils/dates.js";
import { getReview } from "./reviewSchedule.js";

const getStudiedCards = (record) =>
  CARDS.flatMap((card) => {
    const review = getReview(record, card.id);
    return review ? [{ card, review, wrongCount: record.answers[card.id]?.wrong ?? 0 }] : [];
  });

/** Kartu yang waktunya diulang: yang belum dikuasai dan paling sering salah di depan, lalu yang paling lama menunggu. */
export function getDueCards(record, now) {
  const today = toDayKey(now);
  return getStudiedCards(record)
    .filter(({ review }) => review.dueOn <= today)
    .sort(
      (a, b) =>
        a.review.level - b.review.level ||
        b.wrongCount - a.wrongCount ||
        a.review.dueOn.localeCompare(b.review.dueOn),
    )
    .map(({ card }) => card);
}

/** Ulangan setelah hari ini, terdekat di depan: [{ dayKey, count }] */
export function getUpcomingReviews(record, now) {
  const today = toDayKey(now);
  const counts = new Map();
  for (const { review } of getStudiedCards(record)) {
    if (review.dueOn > today) counts.set(review.dueOn, (counts.get(review.dueOn) ?? 0) + 1);
  }
  return [...counts]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([dayKey, count]) => ({ dayKey, count }));
}
