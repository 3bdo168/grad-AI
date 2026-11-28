# Feature: Egyptian Arabic Dialect Adaptation (`feature/dialect`)

## 1. Goal
Enable the agent to comprehend colloquial Egyptian Arabic questions naturally and produce responses in friendly, fluent Egyptian Arabic without losing academic accuracy or technical clarity.

## 2. What It Does
- **Egyptian Dialect Preprocessing & Normalization**: Cleans and normalizes common Egyptian conversational slang, colloquial spellings (e.g., alef variations, tah marbuta, colloquial contractions like "عايز", "إيه", "ازاي", "بتاع").
- **Intent & Technical Query Translation**: Maps informal Egyptian academic queries (e.g., "أنا واقع في المنهج", "لخصلي الحتة دي") into precise academic search queries for BM25 and vector retrieval.
- **Dialect Response Tuning**: Guides model prompts to answer in natural, approachable Egyptian Arabic suitable for university students in Egypt.
- **Reusable Text Cleaner Pipeline**: Exposes a shared normalization utility used across both text chat and incoming voice transcription pipelines.

## 3. Challenges
- **Spelling Variability**: Egyptian Arabic lacks standardized orthography in digital chat, with wide variations for the same word.
- **Balancing Academic Rigor & Colloquial Tone**: Formulating answers that sound like a helpful Egyptian teaching assistant without distorting English scientific formulas, code, or formal course terminology.
- **Small Model Nuances**: Keeping 2B and 4B quantized models focused on Egyptian vocabulary without slipping into overly formal Modern Standard Arabic (MSA) or hallucinated terms.

## 4. Success Criteria
- [ ] **Curated test set of 40-50 Egyptian sentences** representing typical student questions, idioms, and study inquiries.
- [ ] **Clear before/after improvement** in intent classification and response naturalness when dialect processing is enabled.
- [ ] **Replies read as natural Egyptian** while maintaining complete technical correctness.
- [ ] **The cleaner is reusable by voice** (capable of processing noisy transcriptions from speech-to-text models).
