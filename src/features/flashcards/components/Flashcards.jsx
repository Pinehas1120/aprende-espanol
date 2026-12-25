import { Icon } from "../../../components/Icon.jsx";
import { InfoPanel } from "../../../components/InfoPanel.jsx";
import { ProgressBar } from "../../../components/ProgressBar.jsx";
import { useKeyboardShortcuts } from "../../../hooks/useKeyboardShortcuts.js";
import { useSwipe } from "../../../hooks/useSwipe.js";
import { AiActions, createCardRequest, createLessonRequest } from "../../ai-tutor/index.js";
import { SpeakButtons, SpeechNotice } from "../../pronunciation/index.js";
import { getCardDetailsHtml, getCardsByTopic, getLessonHtml, getTopic } from "../../vocabulary/index.js";
import { CategoryFilter } from "./CategoryFilter.jsx";
import { Flashcard } from "./Flashcard.jsx";
import { MasteryFilter } from "./MasteryFilter.jsx";

export function Flashcards({ topicId, flashcards, isKnown }) {
  const { card, categoryId, mastery, isFlipped, isReversed, position, deckSize } = flashcards;
  const topicCards = getCardsByTopic(topicId);
  const knownCount = topicCards.filter((topicCard) => isKnown(topicCard.id)).length;

  // Penjelasan kartu baru ditawarkan setelah kartu dibalik, supaya artinya tidak bocor
  const aiRequests = [card && isFlipped && createCardRequest(card), createLessonRequest(topicId, categoryId)].filter(
    Boolean,
  );

  const swipeRef = useSwipe({ onSwipeLeft: flashcards.next, onSwipeRight: flashcards.previous });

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

      <div className="flashcard-stage">
        <div className="deck-toolbar">
          <button type="button" className="button quiet" onClick={flashcards.toggleDirection}>
            <Icon name="swap" />
            {isReversed ? "Indonesia → Spanyol" : "Spanyol → Indonesia"}
          </button>
          <button type="button" className="button quiet" onClick={flashcards.shuffle}>
            <Icon name="shuffle" />
            Acak
          </button>
        </div>
        <div ref={swipeRef} className="flashcard-with-audio flashcard-swipe">
          <Flashcard
            card={card}
            isFlipped={isFlipped}
            isReversed={isReversed}
            isKnown={Boolean(card && isKnown(card.id))}
            mastery={mastery}
            onFlip={flashcards.flip}
          />
          {/* Hanya saat sisi Spanyol terlihat, supaya jawabannya tidak bocor */}
          <SpeakButtons text={card?.spanish} hidden={isFlipped !== isReversed} />
        </div>
        <SpeechNotice />
        <div className="deck-navigation">
          <button type="button" className="button icon-only" aria-label="Sebelumnya" onClick={flashcards.previous}>
            <Icon name="previous" />
          </button>
          <div className="deck-position">
            <span className="position">
              {position}/{deckSize}
            </span>
            <ProgressBar value={deckSize ? (position / deckSize) * 100 : 0} label="Posisi di tumpukan kartu" />
          </div>
          <button type="button" className="button icon-only" aria-label="Berikutnya" onClick={flashcards.next}>
            <Icon name="next" />
          </button>
        </div>
        <div className="mastery-actions">
          <button type="button" className="button negative" disabled={!card} onClick={() => flashcards.mark(false)}>
            <Icon name="repeat" />
            Belum hafal
          </button>
          <button type="button" className="button primary" disabled={!card} onClick={() => flashcards.mark(true)}>
            <Icon name="check" />
            Sudah hafal
          </button>
        </div>
        <InfoPanel
          key={`details-${card?.id}`}
          title="Catatan tata bahasa"
          html={card && getCardDetailsHtml(card)}
          hidden={!isFlipped}
        />
      </div>

      <div className="flashcard-tools">
        <MasteryFilter selected={mastery} onSelect={flashcards.selectMastery} />
        <div className="footnote">
          Sudah hafal ({getTopic(topicId).name}): {knownCount} / {topicCards.length}
        </div>
        <InfoPanel
          key={`lesson-${categoryId}-${mastery}`}
          title="Materi: rumus dan penjelasan"
          html={getLessonHtml(categoryId)}
        />
        <AiActions requests={aiRequests} />
      </div>
    </section>
  );
}
