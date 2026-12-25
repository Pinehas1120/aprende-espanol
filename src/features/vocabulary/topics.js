import { TOPIC_DETAILS } from "./data/topicDetails.js";

/**
 * Topik dan kategorinya, dalam urutan tampil.
 * Kategori pertama tiap topik memuat semua kartunya. `includes` menandai kategori gabungan.
 */
const topic = (id, name, allId, categories, combined = []) => ({
  id,
  name,
  ...TOPIC_DETAILS[id],
  allCategoryId: allId,
  categories: [
    { id: allId, label: "Semua", includes: categories.map((category) => category.id) },
    ...categories,
    ...combined,
  ],
});

export const TOPICS = [
  topic("routine", "La Rutina", "routine-all", [
    { id: "morning-night", label: "Pagi & malam" },
    { id: "daytime", label: "Sepanjang hari" },
    { id: "leisure", label: "Waktu luang" },
  ]),
  topic("numbers", "Números", "numbers-all", [
    { id: "0-10", label: "Angka 0–10" },
    { id: "11-19", label: "Angka 11–19" },
    { id: "tens", label: "Puluhan" },
    { id: "hundreds", label: "Ratusan" },
    { id: "thousands", label: "Ribuan" },
    { id: "ten-thousands", label: "Puluhan ribu" },
    { id: "hundred-thousands", label: "Ratusan ribu" },
    { id: "millions", label: "Jutaan" },
    { id: "combined", label: "Gabungan" },
    { id: "combined-large", label: "Gabungan besar" },
  ]),
  topic("verbs", "Verbos", "verbs-all", [
    { id: "pronouns", label: "Kata ganti" },
    { id: "infinitive-ar", label: "Infinitif -ar" },
    { id: "infinitive-er", label: "Infinitif -er" },
    { id: "infinitive-ir", label: "Infinitif -ir" },
    { id: "regular", label: "Konjugasi beraturan" },
    { id: "sentences", label: "Kalimat" },
    { id: "ir-tener", label: "ir dan tener" },
    { id: "querer-poder", label: "querer dan poder" },
    { id: "irregular-yo", label: "Bentuk yo khusus" },
    { id: "reflexive", label: "Refleksif" },
  ]),
  topic(
    "ser-estar",
    "Ser y estar",
    "ser-estar-all",
    [
      { id: "ser-forms", label: "Konjugasi ser" },
      { id: "estar-forms", label: "Konjugasi estar" },
      { id: "ser-usage", label: "Kapan pakai ser" },
      { id: "estar-usage", label: "Kapan pakai estar" },
      { id: "meaning-change", label: "Arti berubah" },
    ],
    [
      {
        id: "ser-estar-mixed",
        label: "Ser atau estar? (campuran)",
        includes: ["ser-usage", "estar-usage", "meaning-change"],
      },
    ],
  ),
  topic("travel", "De viaje", "travel-all", [
    { id: "restaurant", label: "Restoran" },
    { id: "transport", label: "Transportasi" },
    { id: "hotel", label: "Hotel" },
    { id: "directions", label: "Bertanya arah" },
  ]),
];

const TOPIC_BY_ID = new Map(TOPICS.map((item) => [item.id, item]));
const CATEGORY_BY_ID = new Map(TOPICS.flatMap((item) => item.categories).map((category) => [category.id, category]));

export const getTopic = (topicId) => TOPIC_BY_ID.get(topicId);
/** Semua kategori sebuah topik kecuali “Semua”, sebagai bab materi. */
export const getChapters = (topicId) => getTopic(topicId).categories.slice(1);
export const getCategory = (categoryId) => CATEGORY_BY_ID.get(categoryId);
