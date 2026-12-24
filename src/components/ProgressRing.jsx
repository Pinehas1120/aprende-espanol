/** Lingkaran persentase. `value`: 0–100. Teks di dalamnya menyampaikan nilainya. */
export function ProgressRing({ value, children }) {
  return (
    <div className="progress-ring" style={{ "--value": value }}>
      <div>{children}</div>
    </div>
  );
}
