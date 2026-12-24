/** Pilihan tunggal berbentuk deretan tombol. `options`: [{ value, label }] */
export function SegmentedControl({ label, options, selected, onSelect }) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map(({ value, label: optionLabel }) => (
        <button key={value} type="button" aria-pressed={value === selected} onClick={() => onSelect(value)}>
          {optionLabel}
        </button>
      ))}
    </div>
  );
}
