const PATHS = {
  home: "M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z",
  book: "M12 7c-2-1.6-4.6-2-8-2v13c3.400 0 6 .4 8 2 2-1.600 4.600-2 8-2V5c-3.400 0-6 .4-8 2zm0 0v13",
  cards: "M8 8h11a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM4 16V5a1 1 0 0 1 1-1h11",
  quiz: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm-3.500-9 2.500 2.500 4.500-5",
  chat: "M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-7l-4.500 4v-4H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm3 4h8m-8 3h5",
  chart: "M5 20v-7m7 7V5m7 15v-10",
  shuffle:
    "M4 7h3.500c5 0 5 10 10 10H20m0 0-3-3m3 3-3 3M4 17h3.500c1.600 0 2.700-1 3.500-2.300M20 7h-2.500c-1.600 0-2.700 1-3.500 2.300M20 7l-3-3m3 3-3 3",
  swap: "M4 9h15m0 0-4-4m4 4-4 4M20 16H5m0 0 3.500-3.500M5 16l3.500 3.500",
  previous: "M14.500 6 8.500 12l6 6",
  next: "m9.500 6 6 6-6 6",
  close: "m6 6 12 12M18 6 6 18",
  check: "m5 12.500 4.500 4.500L19 7.500",
  repeat: "M19 12a7 7 0 1 1-2.200-5.100L19 9m0-5v5h-5",
  sparkle: "M12 4c1 4.800 3.200 7 8 8-4.800 1-7 3.200-8 8-1-4.800-3.200-7-8-8 4.800-1 7-3.200 8-8z",
  volume: "M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6m2.700-8.700a8 8 0 0 1 0 11.400",
  stop: "M7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
  external: "M9 5H6a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3M13 5h6v6m0-6-8 8",
};

/** Ikon garis dekoratif. Tombol yang hanya berisi ikon tetap perlu `aria-label` sendiri. */
export function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  );
}
