import { shuffle } from "../../../utils/shuffle.js";
import { getDistractors } from "./distractors.js";

export const getAnswer = (card) => card.question?.answer ?? card.spanish;

/** Satu soal pilihan ganda: empat pilihan berbeda, tepat satu yang benar. */
export function createQuestion(card) {
  const correct = { text: getAnswer(card), card, isCorrect: true };
  const wrong = getDistractors(card).map((option) => ({ ...option, isCorrect: false }));
  return { card, options: shuffle([correct, ...wrong]) };
}

export const createQuestions = (cards) => shuffle(cards).map(createQuestion);
