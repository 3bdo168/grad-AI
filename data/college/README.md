# College Knowledge Base (`data/college/`)

This directory holds college textbooks, course documents, and the precomputed retrieval-augmented generation (RAG) index used by the agent's `search_college` tool.

---

## Why is this folder empty in Git?

- **Copyright Protection**: Course textbooks and slides are copyrighted academic materials and must not be distributed publicly in the repository.
- **Reproducibility**: All index files (`index.json`, `embeddings.f32`, and `embeddings.json`) are automatically generated from the PDF files and can be regenerated at any time using the ingest script.

---

## Adding Course Materials

1. **Copy your course PDFs** directly into this folder (`data/college/`):
   ```text
   data/college/
   ├── CS433-Selected-Topics-in-AI.pdf
   ├── Data_Science.pdf
   ├── Internet_of_Things.pdf
   └── ...
   ```
2. Ensure the PDFs contain selectable/extractable text (standard digital textbooks or exported slide decks).

---

## Running the Ingest Pipeline

Once your PDFs are placed in this folder, run the ingestion script:

```bash
npm run ingest
# or: node src/ingest.mjs
```

### Prerequisites for Ingestion
- Ensure Ollama is running (`http://localhost:11434`).
- Ensure the embedding model is pulled:
  ```bash
  ollama pull bge-m3
  ```

### What Ingest Does
1. **PDF Text Extraction**: Uses `pdfjs-dist` to parse all PDF files in this directory and split them into structured text chunks.
2. **Chunk Indexing**: Saves text chunks and page mappings to `index.json`.
3. **Dense Embedding Generation**: Generates 1024-dimensional embeddings for each chunk using the Ollama `bge-m3` model and writes them to:
   - `embeddings.f32`: Binary float32 dense vectors for fast memory-mapped cosine similarity search.
   - `embeddings.json`: Metadata containing total chunks, vector dimension, and source file references.

### Recomputing Embeddings Only
If `index.json` has already been generated and you only need to recompute vector embeddings (e.g., using a different embedding model):
```bash
node src/ingest.mjs --embed-only
```
