import { useState } from "react";
import { ModeTabs } from "../components/ModeTabs.jsx";
import { TopicSelector } from "../components/TopicSelector.jsx";
import { Conversation } from "../features/conversation/index.js";
import { Flashcards, useFlashcards } from "../features/flashcards/index.js";
import { Quiz } from "../features/quiz/index.js";
import { getCardsByTopic, TOPICS } from "../features/vocabulary/index.js";
import { useKnownCards } from "../hooks/useKnownCards.js";

const MODES = [
  { id: "flashcards", label: "Flashcard" },
  { id: "quiz", label: "Kuis" },
  { id: "conversation", label: "Conversación" },
];

const TOPIC_OPTIONS = TOPICS.map(({ id, name }) => ({ id, name, cardCount: getCardsByTopic(id).length }));

export function LearningPage() {
  const [topicId, setTopicId] = useState(TOPICS[0].id);
  const [mode, setMode] = useState(MODES[0].id);
  // Naik setiap kali topik atau tab ditekan, supaya kuis dan percakapan selalu mulai dari awal
  const [visit, setVisit] = useState(0);
  const knownCards = useKnownCards();
  const flashcards = useFlashcards({ initialTopicId: topicId, knownCards });

  const openTopic = (id) => {
    setTopicId(id);
    setVisit((count) => count + 1);
    flashcards.openTopic(id);
  };

  const openMode = (id) => {
    setMode(id);
    setVisit((count) => count + 1);
    // Status hafal bisa berubah lewat kuis, jadi tumpukan kartu disusun ulang
    if (id === "flashcards") flashcards.rebuild();
  };

  return (
    <main>
      <h1>Aprende español</h1>
      <p className="subtitle">Belajar kosakata dan kata kerja lewat flashcard dan kuis: Spanyol ↔ Indonesia</p>
      <TopicSelector topics={TOPIC_OPTIONS} selectedId={topicId} onSelect={openTopic} />
      <ModeTabs modes={MODES} selectedId={mode} onSelect={openMode} />
      {mode === "flashcards" && <Flashcards topicId={topicId} flashcards={flashcards} isKnown={knownCards.isKnown} />}
      {mode === "quiz" && (
        <Quiz key={visit} topicId={topicId} knownCards={knownCards} onOpenFlashcards={() => openMode("flashcards")} />
      )}
      {mode === "conversation" && <Conversation key={visit} topicId={topicId} />}
    </main>
  );
}
