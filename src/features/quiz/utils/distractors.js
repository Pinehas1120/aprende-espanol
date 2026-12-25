import { shuffle } from "../../../utils/shuffle.js";
import { getCardsByCategory, getCardsByTopic, isNumberCard, isTravelCard } from "../../vocabulary/index.js";
import { misspellNumber } from "./numberSpelling.js";
import { haveSimilarImages } from "./similarImages.js";

const DISTRACTOR_COUNT = 3;

// Bobot pemilihan pengecoh angka: makin kecil skornya, makin mirip dengan jawaban
const SAME_CATEGORY_BONUS = 0.6;
const SAME_PREFIX_BONUS = 0.3;
const SAME_PREFIX_LENGTH = 3;
const RANDOM_SPREAD = 0.35;
const MISSPELLING_CHANCE = 0.6;

const cardOption = (card) => ({ text: card.spanish, card });
const textOption = (text) => ({ text, card: null });

const magnitude = (card) => Math.log10(Math.max(Number(card.image.replace(/\./g, "")), 0.5));

function commonPrefixLength(a, b) {
  let length = 0;
  while (length < a.length && a[length] === b[length]) length++;
  return length;
}

function numberDistractors(card) {
  const numberCards = getCardsByTopic("numbers");
  const similarityScore = (other) =>
    Math.abs(magnitude(other) - magnitude(card)) -
    (other.category === card.category ? SAME_CATEGORY_BONUS : 0) -
    (commonPrefixLength(other.spanish, card.spanish) >= SAME_PREFIX_LENGTH ? SAME_PREFIX_BONUS : 0) +
    Math.random() * RANDOM_SPREAD;

  const closest = numberCards
    .filter((other) => other.spanish !== card.spanish)
    .map((other) => ({ other, score: similarityScore(other) }))
    .sort((a, b) => a.score - b.score)
    .map(({ other }) => cardOption(other));

  const misspelling = misspellNumber(card.spanish);
  const canUseMisspelling = misspelling && !numberCards.some((other) => other.spanish === misspelling);
  const options =
    canUseMisspelling && Math.random() < MISSPELLING_CHANCE ? [textOption(misspelling), ...closest] : closest;
  return options.slice(0, DISTRACTOR_COUNT);
}

function routineDistractors(card) {
  const picked = [];
  for (const candidate of shuffle(getCardsByTopic("routine"))) {
    if (picked.length === DISTRACTOR_COUNT) break;
    if (candidate.id === card.id) continue;
    if ([card, ...picked].some((other) => haveSimilarImages(other, candidate))) continue;
    picked.push(candidate);
  }
  return picked.map(cardOption);
}

const areSimilar = (a, b) => Boolean(a.similarTo?.includes(b.spanish) || b.similarTo?.includes(a.spanish));

function travelDistractors(card) {
  const candidates = getCardsByCategory(card.category).filter(
    (other) => other.id !== card.id && other.kind === card.kind && !areSimilar(card, other),
  );
  return shuffle(candidates).slice(0, DISTRACTOR_COUNT).map(cardOption);
}

function questionDistractors({ answer, distractors, requiredDistractor }) {
  const candidates = [requiredDistractor, ...shuffle(distractors)].filter((text) => text && text !== answer);
  return [...new Set(candidates)].slice(0, DISTRACTOR_COUNT).map(textOption);
}

export function getDistractors(card) {
  if (isTravelCard(card)) return travelDistractors(card);
  if (card.question) return questionDistractors(card.question);
  return isNumberCard(card) ? numberDistractors(card) : routineDistractors(card);
}
