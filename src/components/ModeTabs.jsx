import { classNames } from "../utils/classNames.js";

/** `modes`: [{ id, label }] */
export function ModeTabs({ modes, selectedId, onSelect }) {
  return (
    <div className="mode-tabs">
      {modes.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={classNames(id === selectedId && "active")}
          onClick={() => onSelect(id)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
