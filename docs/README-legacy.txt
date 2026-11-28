Grad AI local agent
-------------------
Files:  agent.mjs  server.mjs  public/index.html  data.json  lecture.txt  questions.txt  questions2.txt

Run the chat UI (PowerShell, inside this folder):
    node server.mjs
Then open  http://localhost:3000  in the browser.

Choose the model before starting (optional, default qwen3.5:2b):
    $env:OLLAMA_MODEL="qwen3.5:4b"

Other modes:
    node agent.mjs                          terminal chat
    node agent.mjs --file questions.txt     test run -> agent-output-<model>.md

Optional settings:  PORT=3001   HOST=0.0.0.0 (allow other devices on the network)   OLLAMA_URL=http://host:11434
