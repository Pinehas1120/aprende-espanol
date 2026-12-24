import { classNames } from "../../../utils/classNames.js";

const OPTIONS = [
  { value: "all", label: "Semua" },
  { value: "unknown", label: "Belum hafal" },
  { value: "known", label: "Sudah hafal" },
];

export function MasteryFilter({ selected, onSelect }) {
  return (
    <div className="button-row mastery-filter">
      <span className="filter-label">Status:</span>
      {OPTIONS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className={classNames(value === selected && "active")}
          onClick={() => onSelect(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
