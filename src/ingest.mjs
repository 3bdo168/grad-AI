// One-time script: reads every PDF in data/college and builds data/college/index.json
// Run:  node src/ingest.mjs
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";

const __dir = dirname(fileURLToPath(import.meta.url));
const DIR = join(__dir, "..", "data", "college");
const CHUNK = 800;   // target characters per chunk
const OVERLAP = 120; // characters shared between neighbouring chunks
const OLLAMA_URL = process.env.OLLAMA_URL ?? "http://localhost:11434";
const EMBED_MODEL = process.env.EMBED_MODEL ?? "bge-m3";
const EMBED_ONLY = process.argv.includes("--embed-only"); // reuse existing index.json, only (re)build embeddings
const BATCH = 8;

function chunkText(text) {
  const out = [];
  let i = 0;
  while (i < text.length) {
    let end = Math.min(i + CHUNK, text.length);
    if (end < text.length) {
      const cut = Math.max(text.lastIndexOf(". ", end), text.lastIndexOf("\n", end));
      if (cut > i + CHUNK * 0.5) end = cut + 1;
    }
    const piece = text.slice(i, end).trim();
    if (piece.length > 60) out.push(piece);
    if (end >= text.length) break;
    i = Math.max(end - OVERLAP, i + 1);
  }
  return out;
}

let chunks = [];
if (EMBED_ONLY && existsSync(join(DIR, "index.json"))) {
  chunks = JSON.parse(readFileSync(join(DIR, "index.json"), "utf8"));
  console.log(`--embed-only: reusing ${chunks.length} chunks from data/college/index.json`);
} else {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs"); // only needed when reading PDFs
  const files = readdirSync(DIR).filter((f) => f.toLowerCase().endsWith(".pdf"));
  if (!files.length) { console.log("No PDF files found in", DIR); process.exit(1); }

  for (const f of files) {
    const book = basename(f, ".pdf").replace(/_+$/g, "").replace(/_/g, " ").trim();
    const doc = await pdfjs.getDocument({ data: new Uint8Array(readFileSync(join(DIR, f))), verbosity: 0 }).promise;
    let pagesWithText = 0, count = 0;
    for (let p = 1; p <= doc.numPages; p++) {
      const page = await doc.getPage(p);
      const tc = await page.getTextContent();
      const text = tc.items.map((it) => it.str + (it.hasEOL ? "\n" : " ")).join("").replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
      if (text.length < 80) continue;
      pagesWithText++;
      for (const c of chunkText(text)) { chunks.push({ book, page: p, text: c }); count++; }
    }
    console.log(`${book}: ${doc.numPages} pages, ${pagesWithText} with text, ${count} chunks` + (pagesWithText < doc.numPages * 0.3 ? "  <-- WARNING: probably a scanned PDF (needs OCR)" : ""));
  }
  writeFileSync(join(DIR, "index.json"), JSON.stringify(chunks), "utf8");
  console.log(`Done: ${chunks.length} chunks saved to data/college/index.json`);
}

// ---------- embeddings (bge-m3 via Ollama) ----------
async function embedBatch(texts) {
  const res = await fetch(`${OLLAMA_URL}/api/embed`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: EMBED_MODEL, input: texts, keep_alive: "30m" }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(res.status === 404 ? `Model "${EMBED_MODEL}" is not installed. Run: ollama pull ${EMBED_MODEL}` : `Ollama error ${res.status}: ${body}`);
  }
  return (await res.json()).embeddings;
}

console.log(`Embedding ${chunks.length} chunks with ${EMBED_MODEL} (one-time, a few minutes on CPU)...`);
const t0 = Date.now();
let dim = 0;
let all = null;
try {
  for (let i = 0; i < chunks.length; i += BATCH) {
    const batch = chunks.slice(i, i + BATCH);
    const vecs = await embedBatch(batch.map((c) => `${c.book}\n${c.text}`));
    if (!all) { dim = vecs[0].length; all = new Float32Array(chunks.length * dim); }
    vecs.forEach((v, j) => {
      let norm = 0;
      for (const x of v) norm += x * x;
      norm = Math.sqrt(norm) || 1;
      for (let d = 0; d < dim; d++) all[(i + j) * dim + d] = v[d] / norm;
    });
    const done = Math.min(i + BATCH, chunks.length);
    if ((i / BATCH) % 10 === 0 || done === chunks.length) {
      const el = (Date.now() - t0) / 1000;
      console.log(`  ${done}/${chunks.length}  (${el.toFixed(0)}s elapsed, ~${((el / done) * (chunks.length - done)).toFixed(0)}s left)`);
    }
  }
} catch (e) {
  console.log("\nEmbedding failed:", e.message);
  console.log("index.json is saved, so after fixing the problem you can run:  node ingest.mjs --embed-only");
  process.exit(1);
}
writeFileSync(join(DIR, "embeddings.f32"), Buffer.from(all.buffer));
writeFileSync(join(DIR, "embeddings.json"), JSON.stringify({ model: EMBED_MODEL, dim, count: chunks.length }), "utf8");
console.log(`Done: embeddings saved (${chunks.length} x ${dim}). Restart server.mjs.`);