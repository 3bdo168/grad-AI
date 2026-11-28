# Grad AI Local Agent

A local educational AI agent powered by Ollama and Node.js with RAG capabilities over college textbooks and lecture materials, with optional Gemini online fallback.

---

## Project Structure

```text
agent/
├── package.json               # Project manifest and npm scripts
├── package-lock.json          # Dependency lockfile
├── .gitignore                 # Ignores node_modules/
├── README.md                  # Project documentation
│
├── src/                       # Application source code
│   ├── agent.mjs              # Core agent logic, tools, BM25 & semantic search, Ollama runner
│   ├── server.mjs             # Native HTTP server & streaming chat API (/api/chat, /api/status)
│   ├── ingest.mjs             # PDF text extraction & bge-m3 embedding indexing pipeline
│   ├── dialect/               # Placeholder for Egyptian/Arabic dialect modules
│   │   └── README.md
│   ├── voice/                 # Placeholder for voice (STT/TTS) integration
│   │   └── README.md
│   └── vision/                # Placeholder for document vision/multimodal features
│       └── README.md
│
├── data/                      # Runtime data and knowledge bases
│   ├── data.json              # Student assessment records (mock database)
│   ├── lecture.txt            # Biology lecture content for course quizzes
│   └── college/               # College textbooks & RAG index
│       ├── *.pdf              # Course textbook PDFs
│       ├── index.json         # Pre-extracted text chunks
│       ├── embeddings.f32     # Precomputed binary bge-m3 embeddings
│       └── embeddings.json    # Vector index metadata (dimension, chunk count)
│
├── eval/                      # Benchmark evaluation suite
│   ├── questions/             # Evaluation question sets with expected tools
│   │   ├── questions.txt      # Set 1 questions
│   │   └── questions2.txt     # Set 2 questions
│   └── outputs/               # Benchmark run results
│       ├── agent-output-baseline-2b.md
│       ├── agent-output-qwen3.5-2b-set1.md
│       ├── agent-output-qwen3.5-2b-set2.md
│       ├── agent-output-qwen3.5-4b-set1.md
│       └── agent-output-qwen3.5-4b-set2.md
│
├── public/                    # Web chat user interface
│   └── index.html             # Vanilla HTML/CSS/JS frontend
│
├── docs/                      # Documentation and legacy reference
│   └── README-legacy.txt      # Original quickstart notes
│
└── archive/                   # Preserved backups and duplicate files
    ├── files.zip              # Backup snapshot of agent.mjs, server.mjs, index.html
    ├── files0.1.zip           # Earlier backup snapshot of ingest.mjs, agent.mjs
    └── questions2.txt.txt     # Archived duplicate copy of questions2 with CRLF
```

---

## Prerequisites

1. **Node.js** (v18+ recommended)
2. **Ollama** installed and running (`http://localhost:11434`)
3. Models pulled in Ollama:
   ```bash
   ollama pull qwen3.5:2b
   ollama pull bge-m3
   ```

---

## Running the Project

### 1. Web Chat Interface
Start the local HTTP server:
```bash
npm start
# or: node src/server.mjs
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

### 2. Interactive Terminal Chat
Chat directly with the agent in your terminal:
```bash
npm run chat
# or: node src/agent.mjs
```
Type `/bye` to exit.

### 3. Ingestion Pipeline (One-time or when adding new PDFs)
To extract chunks from PDFs and generate dense vector embeddings:
```bash
npm run ingest
# or: node src/ingest.mjs

# If index.json already exists and you only want to recompute embeddings:
node src/ingest.mjs --embed-only
```

### 4. Running Evaluation Benchmarks
Run a batch benchmark against a question set:
```bash
# Runs default eval/questions/questions.txt
npm run test:batch

# Or specify a custom question set:
node src/agent.mjs --file eval/questions/questions2.txt
```
The benchmark outputs are saved automatically into `eval/outputs/agent-output-<model>.md`.

---

## Configuration & Environment Variables

| Variable | Default | Description |
| :--- | :--- | :--- |
| `PORT` | `3000` | Port for the web server |
| `HOST` | `127.0.0.1` | Host address (`0.0.0.0` allows local network access) |
| `OLLAMA_URL` | `http://localhost:11434` | Ollama API endpoint |
| `OLLAMA_MODEL` | `qwen3.5:2b` | Default chat model |
| `EMBED_MODEL` | `bge-m3` | Embedding model for semantic search |
| `GEMINI_API_KEY` | *(empty)* | Optional Gemini API key for online fallback on out-of-scope questions |
| `GEMINI_MODEL` | `gemini-3.5-flash` | Gemini model used when fallback is triggered |
