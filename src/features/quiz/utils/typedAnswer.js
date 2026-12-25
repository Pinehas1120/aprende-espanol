import { getAnswer } from "./createQuestion.js";

const BLANK = "___";
const SEPARATOR = " / ";

/** Huruf besar, spasi ganda, dan tanda baca tidak dinilai. Aksen dan ñ dinilai. */
const normalize = (text) =>
  text
    .normalize("NFC")
    .toLowerCase()
    .replace(/[¿?¡!.,;:…"“”]/g, "")
    .replace(/\s*\/\s*/g, SEPARATOR)
    .replace(/\s+/g, " ")
    .trim();

const removeMarks = (text) => text.normalize("NFD").replace(/\p{Mn}/gu, "");

/** "yo ___" → "yo hablo", supaya jawaban yang menyertakan subjeknya juga diterima. */
function withSubject({ subject, answer }) {
  if (!subject?.endsWith(BLANK)) return [];
  return subject
    .replace(BLANK, "")
    .split("/")
    .map((pronoun) => `${pronoun.trim()} ${answer}`);
}

/** Untuk kosakata perjalanan, "cuenta" diterima seperti "la cuenta". Artikel yang salah tetap salah. */
const withoutArticle = (text) => text.replace(/^(el|la|los|las) /, "");

/** Kalimat utuh sering bisa ditulis dengan cara lain, jadi hasil "salah" tidak selalu pasti. */
export const isOpenEnded = (card) => ["statements", "questions"].includes(card.kind);

/** Semua jawaban yang dianggap benar saat mengetik. Untuk "comer / almorzar", salah satunya cukup. */
export function getAcceptedAnswers(card) {
  const answer = getAnswer(card);
  const accepted = [
    ...(card.variants ?? answer.split(SEPARATOR)),
    answer,
    card.spanish,
    ...(card.alsoAccepted ?? []),
    ...(card.question ? withSubject(card.question) : []),
  ];
  return card.kind === "words" ? [...accepted, ...accepted.map(withoutArticle)] : accepted;
}

/**
 * Menilai jawaban yang diketik. `isAlmost` berarti hurufnya sudah benar, tetapi aksen atau ñ-nya belum:
 * tetap dihitung salah, karena aksen bisa mengubah arti (esta = ini, está = berada).
 */
export function gradeTypedAnswer(card, typed) {
  const text = normalize(typed);
  const accepted = getAcceptedAnswers(card).map(normalize);
  const isCorrect = accepted.includes(text);
  return {
    text: typed.trim(),
    card: null,
    isTyped: true,
    isCorrect,
    isAlmost: !isCorrect && accepted.some((answer) => removeMarks(answer) === removeMarks(text)),
  };
}

/** Jawaban untuk tombol “Belum tahu”. */
export const SKIPPED_ANSWER = { text: "(belum tahu)", card: null, isTyped: true, isCorrect: false, isAlmost: false };

/** Perintah singkat di atas kolom jawaban. */
export function getTypingInstruction(card) {
  if (card.topicId === "numbers") return "Tulis angka ini dengan huruf, dalam bahasa Spanyol";
  if (!card.question?.subject && !card.question?.prompt.includes(BLANK)) return "Tulis dalam bahasa Spanyol";
  const isSerOrEstar = card.topicId === "ser-estar" && !card.question.subject;
  return isSerOrEstar ? "Isi bagian kosong dengan bentuk ser atau estar" : "Isi bagian kosong dengan bentuk yang tepat";
}
