import { getCardsByCategory, getChapters, TOPICS } from "../../vocabulary/index.js";

/** Berapa kartu yang sudah hafal: { known, total, percent, isComplete } */
export function getProgress(cards, isKnown) {
  const known = cards.filter((card) => isKnown(card.id)).length;
  const total = cards.length;
  return { known, total, percent: total ? (known / total) * 100 : 0, isComplete: total > 0 && known === total };
}

/** Bab pertama yang belum selesai, mulai dari topik yang sedang dipilih. null bila semua kartu sudah hafal. */
export function getNextChapter(topicId, isKnown) {
  const start = TOPICS.findIndex((topic) => topic.id === topicId);
  const ordered = [...TOPICS.slice(start), ...TOPICS.slice(0, start)];
  for (const topic of ordered) {
    const category = getChapters(topic.id).find(({ id }) => !getProgress(getCardsByCategory(id), isKnown).isComplete);
    if (category) return { topic, category };
  }
  return null;
}
