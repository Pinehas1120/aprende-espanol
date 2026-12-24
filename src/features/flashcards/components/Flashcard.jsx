import { CardImage } from "../../../components/CardImage.jsx";
import { Icon } from "../../../components/Icon.jsx";
import { classNames } from "../../../utils/classNames.js";

const LONG_TEXT_LENGTH = 30;

const EMPTY_MESSAGES = {
  known: { image: "📭", text: "Belum ada kartu yang sudah hafal" },
  unknown: { image: "🎉", text: "Semua sudah hafal!" },
};

function Word({ text, isSpanish }) {
  return (
    <div
      className={classNames("word", isSpanish && "spanish", text.length > LONG_TEXT_LENGTH && "long")}
      lang={isSpanish ? "es" : undefined}
    >
      {text}
    </div>
  );
}

function CardLabel({ isSpanish, isKnown }) {
  return (
    <div className="flashcard-label">
      <span>{isSpanish ? "Español" : "Indonesia"}</span>
      {isKnown && (
        <span className="badge">
          <Icon name="check" /> Hafal
        </span>
      )}
    </div>
  );
}

export function Flashcard({ card, isFlipped, isReversed, isKnown, mastery, onFlip }) {
  if (!card) {
    const empty = EMPTY_MESSAGES[mastery] ?? EMPTY_MESSAGES.unknown;
    return (
      <div className="flashcard flashcard-empty">
        <div className="card-image">{empty.image}</div>
        <div className="word">{empty.text}</div>
        <p>Pilih “Semua” atau kategori lain untuk melihat kartu.</p>
      </div>
    );
  }

  const handleKeyDown = (event) => {
    if (event.key === "Enter") onFlip();
  };

  return (
    <div
      className={classNames("flashcard", isFlipped && "flipped")}
      role="button"
      tabIndex={0}
      onClick={onFlip}
      onKeyDown={handleKeyDown}
    >
      {/* key baru = kartu baru tanpa animasi balik, supaya jawaban kartu berikutnya tidak sempat terlihat */}
      <div key={`${card.id}-${isReversed}`} className="flashcard-inner">
        <div className="flashcard-face" aria-hidden={isFlipped}>
          <CardLabel isSpanish={!isReversed} isKnown={isKnown} />
          <CardImage card={card} />
          <Word text={isReversed ? card.indonesian : card.spanish} isSpanish={!isReversed} />
          <div className="flip-hint">Ketuk kartu untuk membalik</div>
        </div>
        <div className="flashcard-face flashcard-back" aria-hidden={!isFlipped}>
          <CardLabel isSpanish={isReversed} isKnown={isKnown} />
          <CardImage card={card} />
          <Word text={isReversed ? card.spanish : card.indonesian} isSpanish={isReversed} />
          {card.note && <div className="card-note">{card.note}</div>}
        </div>
      </div>
    </div>
  );
}
