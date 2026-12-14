// Lexicon mode: new copy whose words come from the statements closest in meaning to the request.
//   bun lexicon.ts pool --query "<image or theme>" [--query "<another>"] --out <pool.json> --copy-words <length of the copy> [--size <statements>]
//   bun lexicon.ts check --pool <pool.json> --text "<copy>"
import { arg, loadStatements, pad, tokenize } from "./lib";

// At least this share of the copy's content words must come from the pool.
export const MIN_SHARE = 0.7;

// The pool grows with the copy: one statement per word to write, never too thin to choose from nor too long to read.
export const poolSize = (copyWords: number) => Math.min(300, Math.max(40, Math.round(copyWords)));

export type Word = { word: string; count: number; statements: number[] };
export type Pool = { queries: string[]; statements: { text: string; query: number; similarity: number }[]; words: Word[] };

// Function words, auxiliaries and fillers: they belong to the syntax, which the new copy writes for itself.
const STOPWORDS = new Set(
  `il lo la gli le un uno una di da in con su per tra fra del dello della dei degli delle dell al allo alla ai agli alle all dal dallo dalla dai dagli dalle dall
  nel nello nella nei negli nelle nell sul sullo sulla sui sugli sulle sull col coi che chi cui non né nè ed ad od se ma anche come dove quando quanto quanta quanti quante
  perché poiché affinché finché benché mentre dunque quindi però eppure oppure ovvero cioè infatti ancora già mai sempre più meno molto molta molti molte poco poca pochi poche
  troppo tanto tanta tanti tante tutto tutta tutti tutte ogni ognuno qualche qualcosa qualcuno qualsiasi nulla niente nessuno nessuna altro altra altri altre stesso stessa stessi stesse
  questo questa questi queste quest quello quella quelli quelle quel quei quegli quell ciò mio mia miei mie tuo tua tuoi tue suo sua suoi sue nostro nostra nostri nostre
  vostro vostra vostri vostre loro noi voi lui lei egli ella essi esse mi ti si ci vi ne me te sé io tu sono sei è siamo siete era eri erano ero essere stato stata stati state
  fu furono sia siano sarà saranno sarebbe fosse fossero ho hai ha abbiamo avete hanno aveva avevano avevo avere avuto abbia abbiano avrà avrebbe fa fare fatto può possono poter potere
  deve devono dovere così solo soltanto proprio senza dopo prima sotto sopra dentro fuori contro verso fino oltre durante presso secondo qui qua lì là ecco poi ora adesso allora ormai
  bene male pure neanche nemmeno neppure quasi circa almeno c d l m n s t v un dada`.split(/\s+/),
);
const FINAL_VOWEL = /[aeiouàèéìòóù]$/;

export const contentWords = (text: string) => tokenize(text).filter((t) => t.length > 2 && !STOPWORDS.has(t));

// Loose Italian lexeme match: scuola and scuole, insegna and insegnavano, but not vento and ventura or scarpe and scarso.
export function sameLexeme(a: string, b: string): boolean {
  const [x, y] = [a.replace(FINAL_VOWEL, ""), b.replace(FINAL_VOWEL, "")];
  if (a === b || (x === y && x.length >= 2)) return true;
  let p = 0;
  while (p < a.length && a[p] === b[p]) p++;
  return p >= 5 && p >= 0.6 * Math.max(a.length, b.length);
}

// Each query fills an equal share, so one strong theme cannot crowd out the others.
export function mergeRankings(similarity: ArrayLike<number>[], size: number): { row: number; query: number; similarity: number }[] {
  const ranked = similarity.map((s) => Array.from(s, (v, row) => ({ v, row })).sort((a, b) => b.v - a.v));
  const picked = new Map<number, { row: number; query: number; similarity: number }>();
  const target = Math.min(size, similarity[0]?.length ?? 0);
  const next = ranked.map(() => 0);
  while (picked.size < target) {
    for (let q = 0; q < ranked.length && picked.size < target; q++) {
      while (next[q] < ranked[q].length && picked.has(ranked[q][next[q]].row)) next[q]++;
      const hit = ranked[q][next[q]];
      if (hit) picked.set(hit.row, { row: hit.row, query: q, similarity: +hit.v.toFixed(3) });
    }
  }
  return [...picked.values()];
}

export function lexiconOf(texts: string[]): Word[] {
  const words = new Map<string, Set<number>>();
  texts.forEach((text, i) => { for (const w of contentWords(text)) words.set(w, (words.get(w) ?? new Set()).add(i)); });
  return [...words].map(([word, at]) => ({ word, count: at.size, statements: [...at] })).sort((a, b) => b.count - a.count || a.word.localeCompare(b.word, "it"));
}

export type Report = { total: number; fromPool: { word: string; source: string }[]; outside: string[]; share: number; borrowed: string[] };

// Which content words come from the pool, and which runs of four or more words copy a statement's syntax.
export function lexiconReport(text: string, pool: Pick<Pool, "statements" | "words">): Report {
  const words = [...new Set(contentWords(text))];
  const fromPool: Report["fromPool"] = [];
  const outside: string[] = [];
  for (const word of words) {
    const source = pool.words.find((w) => w.word === word) ?? pool.words.find((w) => sameLexeme(w.word, word));
    if (source) fromPool.push({ word, source: source.word });
    else outside.push(word);
  }
  const tokens = tokenize(text);
  const borrowed = new Set<string>();
  for (const s of pool.statements) {
    const haystack = ` ${tokenize(s.text).join(" ")} `;
    for (let i = 0; i + 4 <= tokens.length; i++) {
      let end = i + 4;
      if (!haystack.includes(` ${tokens.slice(i, end).join(" ")} `)) continue;
      while (end < tokens.length && haystack.includes(` ${tokens.slice(i, end + 1).join(" ")} `)) end++;
      borrowed.add(tokens.slice(i, end).join(" "));
      i = end - 1;
    }
  }
  return { total: words.length, fromPool, outside, share: words.length ? fromPool.length / words.length : 0, borrowed: [...borrowed] };
}

async function pool() {
  const rows = await loadStatements();
  if (!rows) throw new Error("Lexicon mode needs the local corpus (data/enunciati.csv); through the service use one verbatim statement per field.");
  const queries = Bun.argv.flatMap((a, i) => (a === "--query" && Bun.argv[i + 1] ? [Bun.argv[i + 1]] : []));
  if (!queries.length) throw new Error('Pass at least one --query "<image or theme>".');
  // The model ranks a lone word almost at random; a phrase gives it enough meaning to work with.
  const short = queries.filter((q) => tokenize(q).length < 4);
  if (short.length) throw new Error(`Write each query as a phrase of at least 4 words: ${short.map((q) => `«${q}»`).join(", ")}`);
  const copyWords = Number(arg("--copy-words"));
  if (!arg("--size") && !(copyWords > 0)) throw new Error("Pass --copy-words <length of the copy in words>, or --size <statements>.");
  const size = arg("--size") ? Number(arg("--size")) : poolSize(copyWords);
  if (!Number.isInteger(size) || size < 1 || size > 500) throw new Error("--size must be an integer from 1 to 500.");
  const { similarities } = await import("./embed");
  const statements = mergeRankings(await similarities(rows, queries), size).map(({ row, ...hit }) => ({ text: rows[row].text, ...hit }));
  const result: Pool = { queries, statements, words: lexiconOf(statements.map((s) => s.text)) };
  const out = arg("--out");
  if (out) await Bun.write(out, `${JSON.stringify(result, null, 2)}\n`);
  for (const [q, query] of queries.entries()) {
    console.log(`\n${query}`);
    for (const s of statements.filter((s) => s.query === q)) console.log(`  ${pad(s.similarity.toFixed(2), 6)}${s.text}`);
  }
  console.log(`\n${result.words.length} content words in ${statements.length} statements:`);
  console.log(result.words.map((w) => (w.count > 1 ? `${w.word} ${w.count}` : w.word)).join(", "));
}

async function check() {
  const path = arg("--pool");
  const text = arg("--text");
  if (!path || !text) throw new Error('Usage: bun lexicon.ts check --pool <pool.json> --text "<copy>"');
  const r = lexiconReport(text, await Bun.file(path).json());
  console.log(`${r.fromPool.length} of ${r.total} content words from the pool (${Math.round(r.share * 100)}%)`);
  console.log(`from the pool: ${r.fromPool.map((w) => (w.word === w.source ? w.word : `${w.word} (${w.source})`)).join(", ") || "-"}`);
  console.log(`outside: ${r.outside.join(", ") || "-"}`);
  for (const b of r.borrowed) console.log(`ERROR borrowed syntax: «${b}»`);
  const short = r.share < MIN_SHARE;
  if (short) console.log(`ERROR only ${Math.round(r.share * 100)}% from the pool, the minimum is ${MIN_SHARE * 100}%: replace at least ${Math.ceil(MIN_SHARE * r.total) - r.fromPool.length} outside words`);
  if (r.borrowed.length || short) process.exitCode = 1;
}

if (import.meta.main) {
  const command = { pool, check }[Bun.argv[2] as "pool" | "check"];
  if (!command) { console.log("Usage: bun lexicon.ts pool|check  (see the header of this file)"); process.exit(1); }
  await command().catch((e: Error) => { console.error(e.message); process.exitCode = 1; });
}
