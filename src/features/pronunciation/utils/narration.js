const TOKEN = /<(\/?)(\w+)([^>]*)>|([^<]+)/g;
const CELL_TAGS = ["td", "th"];
const BLOCK_TAGS = ["br", "tr", "table", "div"];
const HAS_WORD = /[\p{L}\p{N}]/u;
const SYMBOLS = [
  [/\s*→\s*/g, " menjadi "],
  [/\s*\+\s*/g, " ditambah "],
  [/(\d)–(\d)/g, "$1 sampai $2"],
  [/\s*[=/()|]\s*/g, ", "],
  [/[“”"]/g, ""],
  // Tanda hubung di depan akhiran, seperti "-ar"
  [/(^|\s)-(?=\p{L})/gu, "$1"],
];

/** Lambang diganti kata atau jeda, dan tanda baca berlebih dibuang. */
function toSpeech(text) {
  return SYMBOLS.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), text)
    .replace(/\s+/g, " ")
    .replace(/\s+([,.:;?!])/g, "$1")
    .replace(/,(?:\s*,)+/g, ",")
    .replace(/,\s*([.:;?!])/g, "$1")
    .replace(/^[\s,.:;]+|[\s,:;]+$/g, "");
}

// Kalimat pendek menghindari batas sekitar 15 detik per ucapan pada suara daring Chrome
const splitSentences = (text) => text.replace(/([.!?:;…])\s+/g, "$1\n").split("\n");

/** Memecah HTML menjadi baris, dan tiap baris menjadi potongan teks per bahasa. */
function parseBlocks(html) {
  const blocks = [[]];
  const languages = ["id"];
  const append = (text) => {
    const pieces = blocks.at(-1);
    const lang = languages.at(-1);
    if (pieces.at(-1)?.lang === lang) pieces.at(-1).text += text;
    else pieces.push({ lang, text });
  };
  for (const [, closing, tag, attributes, text] of html.matchAll(TOKEN)) {
    if (text) {
      append(text);
      continue;
    }
    if (closing && CELL_TAGS.includes(tag)) append(", ");
    if (BLOCK_TAGS.includes(tag)) blocks.push([]);
    if (tag === "br") continue;
    if (closing) languages.pop();
    else languages.push(attributes.match(/lang="(\w+)"/)?.[1] ?? languages.at(-1));
  }
  return blocks;
}

/** Mengubah HTML materi menjadi urutan ucapan [{ lang: "id" | "es", text }]. */
export function toNarration(html) {
  return parseBlocks(html)
    .flat()
    .flatMap(({ lang, text }) =>
      splitSentences(toSpeech(text))
        .filter((sentence) => HAS_WORD.test(sentence))
        .map((sentence) => ({ lang, text: sentence })),
    );
}
