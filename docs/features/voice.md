# Feature: Voice Integration & Speech-to-Text (`feature/voice`)

## 1. Goal
Add voice interaction capabilities to allow students to speak queries in Egyptian Arabic/English, receive fast local speech-to-text transcription, and listen to spoken or streamed responses.

## 2. What It Does
- **Audio Capture & Streaming**: Records microphone input in the browser using Web Audio APIs and sends compressed audio packets to the server.
- **Local Speech-to-Text (STT)**: Transcribes Arabic and mixed Arabic/English speech locally using an efficient speech recognition engine (e.g., Whisper quantized / sherpa-onnx).
- **Audio-to-Agent Pipeline**: Feeds transcribed text directly through the Egyptian dialect cleaner into the agent's core decision and search loop.
- **Voice Response (TTS / Audio Feedback)**: Optional voice feedback or streaming text synthesis returning answers to the user.

## 3. Challenges
- **Accented & Colloquial Egyptian Speech**: Many off-the-shelf STT models struggle with rapid colloquial Egyptian phonetics, requiring careful acoustic and language model selection.
- **Latency & Resource Constraints**: Balancing transcription speed and memory usage so STT runs concurrently with Ollama LLM inference on consumer hardware.
- **Code-Switching**: Handling sudden switches between Egyptian Arabic phrases and English technical terms (e.g., "اشرحلي الـ backpropagation").

## 4. Success Criteria
- [ ] **Speech-to-text works accurately for 20 test sentences** containing representative Egyptian student questions and technical jargon.
- [ ] **Accuracy measured and recorded** (Word Error Rate / Character Error Rate documented in benchmark notes).
- [ ] **Reasonable response time** with minimal delay between end-of-speech and transcription generation.
- [ ] **Full voice-to-answer flow works end-to-end** from microphone input to generated response.
