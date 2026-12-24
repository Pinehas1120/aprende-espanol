import { InfoPanel } from "../../../components/InfoPanel.jsx";
import { useKeyboardShortcuts } from "../../../hooks/useKeyboardShortcuts.js";
import { AiActions, createCardRequest, createLessonRequest } from "../../ai-tutor/index.js";
import { getCardDetailsHtml, getCardsByTopic, getLessonHtml, getTopic } from "../../vocabulary/index.js";
import { CategoryFilter } from "./CategoryFilter.jsx";
import { Flashcard } from "./Flashcard.jsx";
import { MasteryFilter } from "./MasteryFilter.jsx";

export function Flashcards({ topicId, flashcards, isKnown }) {
  const { card, categoryId, mastery, isFlipped, isReversed } = flashcards;
  const topicCards = getCardsByTopic(topicId);
  const knownCount = topicCards.filter((topicCard) => isKnown(topicCard.id)).length;

  // Penjelasan kartu baru ditawarkan setelah kartu dibalik, supaya artinya tidak bocor
  const aiRequests = [card && isFlipped && createCardRequest(card), createLessonRequest(topicId, categoryId)].filter(
    Boolean,
  );

  useKeyboardShortcuts({
    ArrowRight: flashcards.next,
    ArrowLeft: flashcards.previous,
    " ": (event) => {
      if (event.target.closest?.(".ai-actions")) return;
      event.preventDefault();
      flashcards.flip();
    },
  });

  return (
    <section className="flashcards">
      <CategoryFilter topicId={topicId} selectedId={categoryId} onSelect={flashcards.selectCategory} />
      <div className="button-row deck-actions">
        <button type="button" onClick={flashcards.toggleDirection}>
          {isReversed ? "Indonesia → Spanyol" : "Spanyol → Indonesia"}
        </button>
        <button type="button" onClick={flashcards.shuffle}>
          Acak
        </button>
      </div>
      <MasteryFilter selected={mastery} onSelect={flashcards.selectMastery} />
      <InfoPanel
        key={`lesson-${categoryId}-${mastery}`}
        title="Materi: rumus dan penjelasan"
        html={getLessonHtml(categoryId)}
      />
      {/* key baru = kartu baru tanpa animasi balik, supaya jawaban kartu berikutnya tidak sempat terlihat */}
      <Flashcard
        key={`${card?.id}-${isReversed}`}
        card={card}
        isFlipped={isFlipped}
        isReversed={isReversed}
        mastery={mastery}
        onFlip={flashcards.flip}
      />
      <InfoPanel
        key={`details-${card?.id}`}
        title="Catatan tata bahasa"
        html={card && getCardDetailsHtml(card)}
        hidden={!isFlipped}
      />
      <div className="nav-row deck-navigation">
        <button type="button" aria-label="Sebelumnya" onClick={flashcards.previous}>
          ‹
        </button>
        <span className="position">
          {flashcards.position}/{flashcards.deckSize}
        </span>
        <button type="button" aria-label="Berikutnya" onClick={flashcards.next}>
          ›
        </button>
      </div>
      <div className="nav-row mastery-actions">
        <button type="button" className="negative" onClick={() => flashcards.mark(false)}>
          Belum hafal
        </button>
        <button type="button" className="positive" onClick={() => flashcards.mark(true)}>
          Sudah hafal
        </button>
      </div>
      <AiActions requests={aiRequests} />
      <div className="footnote">
        Sudah hafal ({getTopic(topicId).name}): {knownCount} / {topicCards.length}
      </div>
    </section>
  );
}
