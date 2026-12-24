import { classNames } from "../utils/classNames.js";

/** `topics`: [{ id, name, cardCount }] */
export function TopicSelector({ topics, selectedId, onSelect }) {
  return (
    <div className="topic-selector">
      {topics.map(({ id, name, cardCount }) => (
        <button
          key={id}
          type="button"
          className={classNames(id === selectedId && "active")}
          onClick={() => onSelect(id)}
        >
          {name}
          <small>{cardCount} kartu</small>
        </button>
      ))}
    </div>
  );
}
