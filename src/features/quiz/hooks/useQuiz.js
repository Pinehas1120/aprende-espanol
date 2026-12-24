import { useReducer } from "react";
import { createQuestions } from "../utils/createQuestion.js";

const SETUP = { phase: "setup", cards: [], questions: [], index: 0, results: [] };

function quizReducer(state, action) {
  switch (action.type) {
    case "started":
      return action.state;
    case "answered":
      // Satu soal hanya bisa dijawab sekali
      return state.results.length > state.index ? state : { ...state, results: [...state.results, action.result] };
    case "advanced": {
      const index = state.index + 1;
      return index < state.questions.length ? { ...state, index } : { ...state, phase: "result" };
    }
    case "closed":
      return SETUP;
    default:
      throw new Error(`Aksi kuis tidak dikenal: ${action.type}`);
  }
}

const createStartedState = (cards) => ({ ...SETUP, phase: "question", cards, questions: createQuestions(cards) });

function summarize({ cards, results }) {
  const [{ topicId }] = cards;
  return {
    topicId: cards.every((card) => card.topicId === topicId) ? topicId : null,
    correct: results.filter((result) => result.isCorrect).length,
    total: results.length,
  };
}

/**
 * Alur kuis: pilih materi, jawab soal, lihat hasil. `onAnswer(cardId, isCorrect)` memperbarui status hafal.
 * `onFinish({ topicId, correct, total })` dipanggil saat soal terakhir selesai; topicId null bila topiknya campuran.
 * Dengan `initialCards`, kuis langsung mulai tanpa memilih materi.
 */
export function useQuiz({ initialCards, onAnswer, onFinish }) {
  const [state, dispatch] = useReducer(quizReducer, initialCards, (cards) =>
    cards?.length ? createStartedState(cards) : SETUP,
  );
  const question = state.questions[state.index];

  const start = (cards) => dispatch({ type: "started", state: createStartedState(cards) });

  const answer = (option) => {
    dispatch({ type: "answered", result: { card: question.card, option, isCorrect: option.isCorrect } });
    onAnswer(question.card.id, option.isCorrect);
  };

  const next = () => {
    if (state.index + 1 === state.questions.length) onFinish(summarize(state));
    dispatch({ type: "advanced" });
  };

  return {
    phase: state.phase,
    question,
    questionNumber: state.index + 1,
    questionCount: state.questions.length,
    results: state.results,
    currentResult: state.results[state.index] ?? null,
    start,
    answer,
    next,
    restart: () => start(state.cards),
    retryWrong: () => start(state.results.filter((result) => !result.isCorrect).map((result) => result.card)),
    close: () => dispatch({ type: "closed" }),
  };
}
