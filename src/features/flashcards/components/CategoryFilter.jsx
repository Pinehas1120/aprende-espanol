import { classNames } from "../../../utils/classNames.js";
import { getCardsByCategory, getTopic } from "../../vocabulary/index.js";

export function CategoryFilter({ topicId, selectedId, onSelect }) {
  return (
    <div className="button-row category-filter">
      {getTopic(topicId).categories.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={classNames(id === selectedId && "active")}
          onClick={() => onSelect(id)}
        >
          {label} ({getCardsByCategory(id).length})
        </button>
      ))}
    </div>
  );
}
