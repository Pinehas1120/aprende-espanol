/** Salam menurut kebiasaan di Spanyol: "buenos días" dipakai sampai waktu makan siang, sekitar pukul 14. */
export function getSpanishGreeting(hour) {
  if (hour >= 6 && hour < 14) return "¡Buenos días!";
  return hour >= 14 && hour < 21 ? "¡Buenas tardes!" : "¡Buenas noches!";
}
