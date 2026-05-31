# Supabase AI RAG Demo (pgvector + evals)

A small, honest demo project that shows **retrieval-augmented generation (RAG)** on
**Supabase Postgres with the pgvector extension**, plus an **eval-first** harness for
measuring answer quality. Built in **TypeScript** with the OpenAI API.

> This is a learning/demo project I built to explore Supabase Vector, embeddings, and
> AI evaluation. It is intentionally small and readable rather than production-scale.

## What it demonstrates
- Storing text embeddings in Postgres using **pgvector** (`vector(1536)` column)
- **Similarity search** via a SQL `match_documents` function (cosine distance, `<=>`)
- A **RAG pipeline**: embed the question → retrieve top chunks → answer with an LLM,
  grounded only in the retrieved context
- An **evaluation harness** (`src/eval.ts`) that scores answers against expected
  keywords — the start of an eval-first feedback loop

## Stack
TypeScript · Supabase (Postgres + pgvector) · OpenAI (`text-embedding-3-small`, `gpt-4o-mini`)

## How it works
```
data/docs.md ──ingest──▶ embeddings in Supabase (pgvector)
                                │
   question ──embed──▶ match_documents() ──▶ top chunks ──▶ LLM ──▶ grounded answer
                                │
                          eval.ts scores answers across fixed test cases
```

## Setup
1. Create a free Supabase project, then run `db/schema.sql` in the SQL editor
   (enables pgvector, creates the `documents` table and `match_documents` function).
2. `cp .env.example .env` and fill in your Supabase URL + service role key and OpenAI key.
3. `npm install`
4. `npm run ingest`  &nbsp;# embed the sample knowledge base
5. `npm run ask -- "Is the anon key safe to use in a browser?"`
6. `npm run eval`   &nbsp;# run the eval harness and print a score

## Files
| File | What it does |
|------|--------------|
| `db/schema.sql` | pgvector setup + similarity search function |
| `src/lib.ts` | Supabase + OpenAI clients, `embed()`, `chunk()` |
| `src/ingest.ts` | Chunk → embed → store the knowledge base |
| `src/ask.ts` | The RAG query pipeline |
| `src/eval.ts` | Eval-first harness scoring answer quality |

## Ideas to extend
- Add MCP (Model Context Protocol) so an agent can query this knowledge base
- Move the pipeline into a Supabase Edge Function
- Add more eval cases and track score over time
