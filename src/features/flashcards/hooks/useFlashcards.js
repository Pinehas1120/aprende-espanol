import { useReducer } from "react";
import { shuffle } from "../../../utils/shuffle.js";
import { getCard, getCardsByCategory, getTopic } from "../../vocabulary/index.js";

const MASTERY_FILTERS = {
  all: () => true,
  unknown: (isKnown) => !isKnown,
  known: (isKnown) => isKnown,
};

const showCard = (state, index) => ({ ...state, index, isFlipped: false });

function flashcardReducer(state, action) {
  switch (action.type) {
    case "deckBuilt":
      return showCard({ ...state, ...action.filters, deck: action.deck }, 0);
    case "shuffled":
      return showCard({ ...state, deck: action.deck }, 0);
    case "moved":
      if (!state.deck.length) return state;
      return showCard(state, (state.index + action.step + state.deck.length) % state.deck.length);
    case "currentRemoved": {
      const deck = state.deck.filter((_, index) => index !== state.index);
      return showCard({ ...state, deck }, state.index < deck.length ? state.index : 0);
    }
    case "directionToggled":
      return showCard({ ...state, isReversed: !state.isReversed }, state.index);
    case "flipped":
      return { ...state, isFlipped: !state.isFlipped };
    default:
      throw new Error(`Aksi flashcard tidak dikenal: ${action.type}`);
  }
}

function buildDeck({ categoryId, mastery }, isKnown) {
  const matches = MASTERY_FILTERS[mastery];
  return getCardsByCategory(categoryId)
    .map((card) => card.id)
    .filter((cardId) => matches(isKnown(cardId)));
}

const topicFilters = (topicId) => ({ categoryId: getTopic(topicId).allCategoryId, mastery: "all" });

function createInitialState({ topicId, isKnown }) {
  const filters = topicFilters(topicId);
  return { ...filters, deck: buildDeck(filters, isKnown), index: 0, isReversed: false, isFlipped: false };
}

/** Tumpukan flashcard: filter, urutan, posisi, arah, dan sisi kartu yang terlihat. */
export function useFlashcards({ initialTopicId, knownCards }) {
  const { isKnown, setKnown } = knownCards;
  const [state, dispatch] = useReducer(flashcardReducer, { topicId: initialTopicId, isKnown }, createInitialState);
  const { categoryId, mastery, deck, index, isReversed, isFlipped } = state;
  const cardId = deck[index];

  const rebuild = (changes = {}) => {
    const filters = { categoryId, mastery, ...changes };
    dispatch({ type: "deckBuilt", filters, deck: buildDeck(filters, isKnown) });
  };

  const move = (step) => dispatch({ type: "moved", step });

  const mark = (known) => {
    if (!cardId) return;
    setKnown(cardId, known);
    const stillMatches = MASTERY_FILTERS[mastery](known);
    if (stillMatches) move(1);
    else dispatch({ type: "currentRemoved" });
  };

  return {
    categoryId,
    mastery,
    isReversed,
    isFlipped,
    card: cardId ? getCard(cardId) : null,
    position: deck.length ? index + 1 : 0,
    deckSize: deck.length,
    openTopic: (topicId) => rebuild(topicFilters(topicId)),
    openCategory: (id) => rebuild({ categoryId: id, mastery: "all" }),
    selectCategory: (id) => rebuild({ categoryId: id }),
    selectMastery: (value) => rebuild({ mastery: value }),
    rebuild: () => rebuild(),
    shuffle: () => dispatch({ type: "shuffled", deck: shuffle(deck) }),
    toggleDirection: () => dispatch({ type: "directionToggled" }),
    flip: () => dispatch({ type: "flipped" }),
    previous: () => move(-1),
    next: () => move(1),
    mark,
  };
}
