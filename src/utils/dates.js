const pad = (number) => String(number).padStart(2, "0");

/** Tanggal setempat sebagai "2026-12-24", supaya bisa diurutkan. */
export const toDayKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** "2026-12-24" menjadi "Hari ini", "Kemarin", atau "Kam, 24 Des". */
export function formatDay(dayKey, now = new Date()) {
  if (dayKey === toDayKey(now)) return "Hari ini";
  if (dayKey === toDayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1))) return "Kemarin";
  const [year, month, day] = dayKey.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: year === now.getFullYear() ? undefined : "numeric",
  });
}
