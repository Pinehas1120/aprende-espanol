import { useSelectedInView } from "../../../hooks/useSelectedInView.js";
import { getCardsByCategory, getTopic } from "../../vocabulary/index.js";

export function CategoryFilter({ topicId, selectedId, onSelect }) {
  const rowRef = useSelectedInView(selectedId);
  return (
    <div ref={rowRef} className="chip-row" role="group" aria-label="Pilih kategori">
      {getTopic(topicId).categories.map(({ id, label }) => (
        <button key={id} type="button" className="chip" aria-pressed={id === selectedId} onClick={() => onSelect(id)}>
          {label} ({getCardsByCategory(id).length})
        </button>
      ))}
    </div>
  );
}
