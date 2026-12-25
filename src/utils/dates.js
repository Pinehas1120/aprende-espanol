const pad = (number) => String(number).padStart(2, "0");

/** Tanggal setempat sebagai "2026-12-24", supaya bisa diurutkan. */
export const toDayKey = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const addDays = (date, days) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

/** true bila teksnya tanggal yang benar-benar ada, seperti "2026-12-24". */
export function isDayKey(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  return toDayKey(new Date(year, month - 1, day)) === value;
}

/** "2026-12-24" menjadi "Hari ini", "Kemarin", "Besok", atau "Kam, 24 Des". */
export function formatDay(dayKey, now = new Date()) {
  if (dayKey === toDayKey(now)) return "Hari ini";
  if (dayKey === toDayKey(addDays(now, -1))) return "Kemarin";
  if (dayKey === toDayKey(addDays(now, 1))) return "Besok";
  const [year, month, day] = dayKey.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: year === now.getFullYear() ? undefined : "numeric",
  });
}
