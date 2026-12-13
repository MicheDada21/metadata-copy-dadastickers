// Local semantic search over the statements: a multilingual sentence model that runs on this machine, free and offline
// after the first run. The corpus is never uploaded. Runtime, model and index live in ~/.cache/dadastickers, outside the
// skill folder, so no public package can pick them up.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import type { Statement } from "./lib";

const MODEL = "Xenova/paraphrase-multilingual-MiniLM-L12-v2";
const RUNTIME = "@huggingface/transformers@4.3.2";
const CACHE = join(homedir(), ".cache", "dadastickers");
const RUNTIME_DIR = join(CACHE, "runtime");
const DIM = 384;
const BATCH = 64;

type Extractor = (texts: string[], options: object) => Promise<{ data: Float32Array }>;

// Installed on first use (about 270 MB, plus 130 MB for the model).
async function loadExtractor(): Promise<Extractor> {
  const version = RUNTIME.slice(RUNTIME.lastIndexOf("@") + 1);
  const pkg = join(RUNTIME_DIR, "node_modules", "@huggingface", "transformers", "package.json");
  if (!existsSync(pkg) || (await Bun.file(pkg).json()).version !== version) {
    console.error(`First run: installing ${RUNTIME} and its model in ${CACHE}`);
    mkdirSync(RUNTIME_DIR, { recursive: true });
    writeFileSync(join(RUNTIME_DIR, "package.json"), '{"private":true}\n');
    const install = Bun.spawnSync([process.execPath, "add", RUNTIME], { cwd: RUNTIME_DIR, stdout: "ignore", stderr: "pipe" });
    if (install.exitCode !== 0) throw new Error(`Could not install ${RUNTIME}: ${install.stderr.toString().slice(-400)}`);
    const bin = join(RUNTIME_DIR, "node_modules", "onnxruntime-node", "bin");
    for (const napi of existsSync(bin) ? readdirSync(bin) : []) {
      for (const os of readdirSync(join(bin, napi))) if (os !== process.platform) rmSync(join(bin, napi, os), { recursive: true });
    }
  }
  const { pipeline, env } = await import(Bun.resolveSync("@huggingface/transformers", RUNTIME_DIR));
  env.cacheDir = join(CACHE, "models");
  return pipeline("feature-extraction", MODEL, { dtype: "q8" });
}

const embed = async (extract: Extractor, texts: string[]) => (await extract(texts, { pooling: "mean", normalize: true })).data;

// One vector per statement, rebuilt (about 20 seconds) only when the corpus or the model changes.
async function loadIndex(extract: Extractor, rows: Statement[]): Promise<Float32Array> {
  const key = createHash("sha256").update(JSON.stringify([MODEL, rows.map((r) => r.text)])).digest("hex").slice(0, 16);
  const path = join(CACHE, `index-${key}.bin`);
  if (existsSync(path)) {
    const saved = new Float32Array(await Bun.file(path).arrayBuffer());
    if (saved.length === rows.length * DIM) return saved;
  }
  console.error(`Indexing ${rows.length} statements`);
  const index = new Float32Array(rows.length * DIM);
  const order = rows.map((_, i) => i).sort((a, b) => rows[a].length - rows[b].length); // similar lengths share a batch
  for (let i = 0; i < order.length; i += BATCH) {
    const batch = order.slice(i, i + BATCH);
    const data = await embed(extract, batch.map((j) => rows[j].text));
    batch.forEach((j, k) => index.set(data.subarray(k * DIM, (k + 1) * DIM), j * DIM));
  }
  for (const f of readdirSync(CACHE)) if (/^index-.*\.bin$/.test(f)) rmSync(join(CACHE, f));
  const tmp = `${path}.${process.pid}`;
  writeFileSync(tmp, new Uint8Array(index.buffer), { mode: 0o600 });
  renameSync(tmp, path);
  return index;
}

// For each query, every statement's cosine similarity.
export async function similarities(rows: Statement[], queries: string[]): Promise<Float32Array[]> {
  const extract = await loadExtractor();
  const index = await loadIndex(extract, rows);
  const data = await embed(extract, queries);
  return queries.map((_, q) => {
    const scores = new Float32Array(rows.length);
    for (let i = 0; i < rows.length; i++) {
      let dot = 0;
      for (let d = 0; d < DIM; d++) dot += index[i * DIM + d] * data[q * DIM + d];
      scores[i] = dot;
    }
    return scores;
  });
}
