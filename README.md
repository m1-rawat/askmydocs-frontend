# AskMyDocs
RAG-based document Q&A system

## Tech Stack
FastAPI | LanceDB | SentenceTransformers | Groq (Llama 3) | React | TypeScript | Tailwind

## How it works
1. Upload PDF
2. Text extracted and chunked
3. Chunks embedded using SentenceTransformers
4. Stored in LanceDB
5. User question embedded and matched via cosine similarity
6. Top 3 chunks + question sent to Groq
7. Answer returned