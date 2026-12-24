import { conjugationTable } from "./conjugation.js";
import { GRAMMAR_NOTES, NOTE_BY_WORD } from "./data/grammarNotes.js";
import { LESSONS } from "./data/lessons.js";

/** Isi panel Materi (HTML) untuk sebuah kategori, atau null. */
export const getLessonHtml = (categoryId) => LESSONS[categoryId] ?? null;

/** Catatan tata bahasa khusus (HTML) untuk sebuah kartu, atau null. */
export const getGrammarNoteHtml = (card) => GRAMMAR_NOTES[NOTE_BY_WORD[card.spanish]] ?? null;

/** Isi panel di bawah kartu: catatan khusus, atau tabel konjugasi kata kerjanya. */
export const getCardDetailsHtml = (card) =>
  getGrammarNoteHtml(card) ?? (card.verb ? conjugationTable(card.verb) : null);
