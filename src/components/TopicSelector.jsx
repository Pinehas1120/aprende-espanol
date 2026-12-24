import { useSelectedInView } from "../hooks/useSelectedInView.js";

/** `topics`: [{ id, name, cardCount }] */
export function TopicSelector({ topics, selectedId, onSelect }) {
  const rowRef = useSelectedInView(selectedId);
  return (
    <div ref={rowRef} className="topic-selector" role="group" aria-label="Pilih topik">
      {topics.map(({ id, name, cardCount }) => (
        <button key={id} type="button" aria-pressed={id === selectedId} onClick={() => onSelect(id)}>
          {name}
          <small>{cardCount} kartu</small>
        </button>
      ))}
    </div>
  );
}
