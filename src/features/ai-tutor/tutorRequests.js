import { htmlToText } from "../../utils/htmlToText.js";
import {
  conjugate,
  getCardsByCategory,
  getCategory,
  getGrammarNoteHtml,
  getLessonHtml,
  getTopic,
  isNumberCard,
  PERSONS,
} from "../vocabulary/index.js";
import { TUTOR_RULES } from "./tutorRules.js";

const MAX_LESSON_CARDS = 60;

const joinLines = (lines) => lines.filter(Boolean).join("\n");

const createPrompt = (dataTitle, data, task) => `${TUTOR_RULES}\n${dataTitle}\n${data}\n\nTAREA\n${task}`;

function describeCard(card) {
  const grammarNote = getGrammarNoteHtml(card);
  const conjugation =
    card.verb &&
    conjugate(card.verb)
      .map((form, person) => `${PERSONS[person]} = ${form}`)
      .join("; ");
  return joinLines([
    `Bahasa Spanyol: ${card.spanish}`,
    `Arti: ${card.indonesian}`,
    isNumberCard(card) && `Angka: ${card.image}`,
    card.note && `Catatan: ${card.note}`,
    grammarNote && `Tata bahasa: ${htmlToText(grammarNote)}`,
    conjugation && `Konjugasi ${card.verb} (presente): ${conjugation}`,
    `Topik: ${getTopic(card.topicId).name}, kategori: ${getCategory(card.category).label}`,
  ]);
}

export const createCardRequest = (card) => ({
  label: "Jelaskan kartu ini",
  prompt: createPrompt(
    "DATA KARTU",
    describeCard(card),
    "Explica esta tarjeta en 120 palabras como máximo: qué significa y cuándo se usa, su forma o patrón gramatical, dos frases de ejemplo y un error frecuente. Termina con una pregunta corta de práctica, sin dar la respuesta.",
  ),
});

export function createLessonRequest(topicId, categoryId) {
  const topic = getTopic(topicId);
  const category = getCategory(categoryId);
  const lesson = getLessonHtml(categoryId);
  const cards = getCardsByCategory(categoryId);
  const cardList = cards
    .slice(0, MAX_LESSON_CARDS)
    .map((card) => `${card.spanish} = ${card.indonesian}`)
    .join("; ");
  const remaining = cards.length - MAX_LESSON_CARDS;

  return {
    label: `Jelaskan materi: ${categoryId === topic.allCategoryId ? topic.name : category.label}`,
    prompt: createPrompt(
      "DATA MATERI",
      joinLines([
        `Topik: ${topic.name}, kategori: ${category.label}`,
        lesson && `Penjelasan di aplikasi:\n${htmlToText(lesson)}`,
        `Kartu: ${cardList}${remaining > 0 ? `; dan ${remaining} kartu lain` : ""}`,
      ]),
      "Explica este tema en 180 palabras como máximo: la idea principal, un truco para recordarlo, tres ejemplos útiles para viajar por España y un error frecuente. Termina con una pregunta corta de práctica, sin dar la respuesta.",
    ),
  };
}

function describeChoice({ option, isCorrect }) {
  if (isCorrect) return `${option.text} (benar)`;
  if (option.isTyped) return `${option.text} (salah; diketik sendiri oleh siswa)`;
  return option.card
    ? `${option.text} (salah; artinya: ${option.card.indonesian})`
    : `${option.text} (salah; bisa jadi bentuk lain atau ejaan jebakan yang memang tidak ada)`;
}

/** `result`: jawaban kuis { card, option, isCorrect }. */
export function createAnswerRequest(result) {
  const { card, isCorrect } = result;
  const { question } = card;
  const questionText =
    question &&
    `Soal: ${question.prompt}${question.subject ? ` ${question.subject}` : ""}${question.hint ? ` (${question.hint})` : ""}`;
  const goal = isCorrect
    ? "Explica por qué esa respuesta es correcta"
    : "Explica por qué la opción del estudiante es incorrecta y por qué la respuesta correcta es la buena";

  return {
    label: isCorrect ? "Jelaskan jawaban ini" : "Kenapa jawabanku salah?",
    prompt: createPrompt(
      "DATA SOAL KUIS",
      joinLines([
        questionText,
        `Jawaban benar: ${question?.answer ?? card.spanish}`,
        `Pilihan siswa: ${describeChoice(result)}`,
        describeCard(card),
      ]),
      `${goal}, en 100 palabras como máximo, con otra frase de ejemplo y un truco para recordarlo.`,
    ),
  };
}
