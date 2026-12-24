import { CardImage } from "../../../components/CardImage.jsx";
import { classNames } from "../../../utils/classNames.js";

const IMAGE_SIZE = 64;

const EMPTY_MESSAGES = {
  known: { image: "📭", text: "Belum ada kartu yang sudah hafal" },
  unknown: { image: "🎉", text: "Semua sudah hafal!" },
};

export function Flashcard({ card, isFlipped, isReversed, mastery, onFlip }) {
  const empty = EMPTY_MESSAGES[mastery] ?? EMPTY_MESSAGES.unknown;
  const frontText = isReversed ? card?.indonesian : card?.spanish;
  const backText = isReversed ? card?.spanish : card?.indonesian;

  return (
    <div className={classNames("flashcard", isFlipped && "flipped")} onClick={onFlip}>
      <div className="flashcard-inner">
        <div className="flashcard-face">
          {card ? <CardImage card={card} size={IMAGE_SIZE} /> : <div className="card-image">{empty.image}</div>}
          <div className="word">{card ? frontText : empty.text}</div>
          <div className="flip-hint">Ketuk kartu untuk membalik</div>
        </div>
        <div className="flashcard-face flashcard-back">
          {card && (
            <>
              <CardImage card={card} size={IMAGE_SIZE} />
              <div className="word">{backText}</div>
              <div className="card-note">{card.note}</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
