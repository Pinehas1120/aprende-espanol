// Konjugasi presente de indicativo. Urutan bentuk mengikuti PERSONS.
export const PERSONS = [
  "yo",
  "tú",
  "él / ella / usted",
  "nosotros / nosotras",
  "vosotros / vosotras",
  "ellos / ellas / ustedes",
];

const ENDINGS = {
  ar: ["o", "as", "a", "amos", "áis", "an"],
  er: ["o", "es", "e", "emos", "éis", "en"],
  ir: ["o", "es", "e", "imos", "ís", "en"],
};

const REFLEXIVE_PRONOUNS = ["me", "te", "se", "nos", "os", "se"];

// Kata kerja yang tidak ada di sini dianggap beraturan, jadi yang tidak beraturan wajib didaftarkan.
const IRREGULAR_FORMS = {
  ser: ["soy", "eres", "es", "somos", "sois", "son"],
  estar: ["estoy", "estás", "está", "estamos", "estáis", "están"],
  ir: ["voy", "vas", "va", "vamos", "vais", "van"],
  tener: ["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"],
  querer: ["quiero", "quieres", "quiere", "queremos", "queréis", "quieren"],
  poder: ["puedo", "puedes", "puede", "podemos", "podéis", "pueden"],
  hacer: ["hago", "haces", "hace", "hacemos", "hacéis", "hacen"],
  salir: ["salgo", "sales", "sale", "salimos", "salís", "salen"],
  poner: ["pongo", "pones", "pone", "ponemos", "ponéis", "ponen"],
  venir: ["vengo", "vienes", "viene", "venimos", "venís", "vienen"],
  decir: ["digo", "dices", "dice", "decimos", "decís", "dicen"],
  dar: ["doy", "das", "da", "damos", "dais", "dan"],
  ver: ["veo", "ves", "ve", "vemos", "veis", "ven"],
  saber: ["sé", "sabes", "sabe", "sabemos", "sabéis", "saben"],
  conocer: ["conozco", "conoces", "conoce", "conocemos", "conocéis", "conocen"],
  traer: ["traigo", "traes", "trae", "traemos", "traéis", "traen"],
  despertar: ["despierto", "despiertas", "despierta", "despertamos", "despertáis", "despiertan"],
  acostar: ["acuesto", "acuestas", "acuesta", "acostamos", "acostáis", "acuestan"],
  vestir: ["visto", "vistes", "viste", "vestimos", "vestís", "visten"],
};

const withoutReflexive = (verb) => verb.replace(/se$/, "");

/** Mengembalikan keenam bentuk presente dari sebuah infinitif, termasuk yang refleksif. */
export function conjugate(verb) {
  const base = withoutReflexive(verb);
  const stem = base.slice(0, -2);
  const forms = IRREGULAR_FORMS[base] ?? ENDINGS[base.slice(-2)].map((ending) => stem + ending);
  return base === verb ? forms : forms.map((form, person) => `${REFLEXIVE_PRONOUNS[person]} ${form}`);
}

function highlightEnding(verb, form) {
  const base = withoutReflexive(verb);
  if (IRREGULAR_FORMS[base]) return form;
  const stem = base.slice(0, -2);
  const endingStart = form.lastIndexOf(stem) + stem.length;
  return `${form.slice(0, endingStart)}<b>${form.slice(endingStart)}</b>`;
}

/** Tabel konjugasi sebagai HTML statis; akhiran beraturan ditebalkan. */
export function conjugationTable(...verbs) {
  const conjugations = verbs.map(conjugate);
  const header = verbs.map((verb) => `<th>${verb}</th>`).join("");
  const rows = PERSONS.map((person, index) => {
    const cells = verbs
      .map((verb, column) => `<td>${highlightEnding(verb, conjugations[column][index])}</td>`)
      .join("");
    return `<tr><td>${person}</td>${cells}</tr>`;
  }).join("");
  return `<div class="table-scroll"><table lang="es"><tr><th></th>${header}</tr>${rows}</table></div>`;
}
