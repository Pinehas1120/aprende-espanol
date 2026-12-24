import { useState } from "react";
import { useFlashcards } from "../features/flashcards/index.js";
import { useQuizStats } from "../features/progress/index.js";
import { TOPICS } from "../features/vocabulary/index.js";
import { useHashView } from "./useHashView.js";
import { useKnownCards } from "./useKnownCards.js";

/** Keadaan yang dipakai bersama semua halaman: halaman aktif, topik, status hafal, tumpukan kartu, dan hasil kuis. */
export function useLearningSession(viewIds) {
  const [topicId, setTopicId] = useState(TOPICS[0].id);
  // Naik setiap kali topik ditekan, supaya kuis dan percakapan mulai dari awal
  const [topicVisit, setTopicVisit] = useState(0);
  // Kartu untuk kuis yang langsung dimulai dari halaman lain, atau null untuk memilih materi dulu
  const [quizCards, setQuizCards] = useState(null);
  const knownCards = useKnownCards();
  const quizStats = useQuizStats();
  const flashcards = useFlashcards({ initialTopicId: topicId, knownCards });
  const view = useHashView(viewIds, {
    // Status hafal bisa berubah lewat kuis, jadi tumpukan kartu disusun ulang
    onEnter: (viewId) => viewId === "flashcard" && flashcards.rebuild(),
  });

  const openTopic = (id) => {
    setTopicId(id);
    setTopicVisit((count) => count + 1);
    setQuizCards(null);
    flashcards.openTopic(id);
  };

  return {
    viewId: view.viewId,
    visit: view.visit,
    /** Dipakai sebagai key untuk halaman yang harus mulai dari awal. */
    visitKey: `${view.visit}-${topicVisit}`,
    topicId,
    quizCards,
    flashcards,
    isKnown: knownCards.isKnown,
    quizStats,
    openTopic,
    openView: (viewId) => {
      setQuizCards(null);
      view.navigate(viewId);
    },
    openLessons: (id) => {
      openTopic(id);
      view.navigate("materi");
    },
    studyCategory: (id, categoryId) => {
      openTopic(id);
      flashcards.openCategory(categoryId);
      view.navigate("flashcard");
    },
    startQuiz: (cards) => {
      openTopic(cards[0].topicId);
      setQuizCards(cards);
      view.navigate("kuis");
    },
    recordAnswer: (cardId, isCorrect) => {
      knownCards.setKnown(cardId, isCorrect);
      quizStats.record(cardId, isCorrect);
    },
  };
}
