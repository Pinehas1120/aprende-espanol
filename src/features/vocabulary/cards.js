import { NUMBER_WORDS } from "./data/numbers.js";
import { ROUTINE_WORDS } from "./data/routine.js";
import { TRAVEL_WORDS } from "./data/travel.js";
import { getCategory, getTopic } from "./topics.js";
import { buildSerEstarCards, buildVerbCards } from "./verbCards.js";

const wordCards = (wordsByCategory) =>
  Object.entries(wordsByCategory).flatMap(([category, words]) => words.map((word) => ({ ...word, category })));

/** Kartu perjalanan. `kind` membuat kuis hanya mencampur kata dengan kata, dan pertanyaan dengan pertanyaan. */
const travelCards = () =>
  Object.entries(TRAVEL_WORDS).flatMap(([category, wordsByKind]) =>
    Object.entries(wordsByKind).flatMap(([kind, words]) =>
      words.map((word) => ({ ...word, category, kind, question: { showImage: true, prompt: word.indonesian } })),
    ),
  );

const toCard = (topicId) => (card) => ({
  note: "",
  verb: null,
  question: null,
  ...card,
  id: `${card.category}:${card.spanish}`,
  topicId,
});

/**
 * Satu database untuk flashcard dan kuis: kartu baru otomatis muncul di keduanya.
 * Khusus kuis mengetik: `variants` menggantikan pemisahan "a / b" bila bagiannya tidak bisa berdiri sendiri,
 * dan `alsoAccepted` berisi jawaban lain yang juga benar.
 * `question` tidak ada pada kartu La Rutina dan Números. Kartu itu memakai gambar atau angkanya sebagai soal.
 */
export const CARDS = [
  ...wordCards(ROUTINE_WORDS).map(toCard("routine")),
  ...wordCards(NUMBER_WORDS).map(toCard("numbers")),
  ...buildVerbCards().map(toCard("verbs")),
  ...buildSerEstarCards().map(toCard("ser-estar")),
  ...travelCards().map(toCard("travel")),
];

const CARD_BY_ID = new Map(CARDS.map((card) => [card.id, card]));

export const getCard = (cardId) => CARD_BY_ID.get(cardId);
export const isNumberCard = (card) => card.topicId === "numbers";
export const isTravelCard = (card) => card.topicId === "travel";

export function getCardsByCategory(categoryId) {
  const { includes } = getCategory(categoryId);
  return CARDS.filter((card) => (includes ? includes.includes(card.category) : card.category === categoryId));
}

export const getCardsByTopic = (topicId) => getCardsByCategory(getTopic(topicId).allCategoryId);
