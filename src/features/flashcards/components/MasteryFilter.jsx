import { SegmentedControl } from "../../../components/SegmentedControl.jsx";

const OPTIONS = [
  { value: "all", label: "Semua" },
  { value: "unknown", label: "Belum hafal" },
  { value: "known", label: "Sudah hafal" },
];

export function MasteryFilter({ selected, onSelect }) {
  return (
    <div className="mastery-filter">
      <span className="field-label">Tampilkan kartu</span>
      <SegmentedControl label="Tampilkan kartu" options={OPTIONS} selected={selected} onSelect={onSelect} />
    </div>
  );
}
