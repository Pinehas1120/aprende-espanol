import { getCardsByCategory } from "../../vocabulary/index.js";
import { getProgress } from "../utils/progress.js";

/** Satu ubin untuk tiap kartu di bab; ubin terisi berarti kartunya sudah hafal. */
export function ChapterMosaic({ category, isKnown }) {
  const cards = getCardsByCategory(category.id);
  const { known, total } = getProgress(cards, isKnown);
  return (
    <div className="mosaic-row">
      <span className="mosaic-label">{category.label}</span>
      <span className="mosaic-count">
        {known}/{total}
      </span>
      <div className="mosaic" aria-hidden="true">
        {cards.map((card) => (
          <i key={card.id} data-known={isKnown(card.id) || undefined} />
        ))}
      </div>
    </div>
  );
}
