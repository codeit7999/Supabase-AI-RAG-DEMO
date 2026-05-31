-- Run this in the Supabase SQL editor before ingesting.

-- 1. Enable the pgvector extension
create extension if not exists vector;

-- 2. Table to hold document chunks + their embeddings
--    text-embedding-3-small produces 1536-dimensional vectors.
create table if not exists documents (
  id        bigserial primary key,
  content   text not null,
  embedding vector(1536)
);

-- 3. Similarity search function (cosine distance via the <=> operator)
create or replace function match_documents (
  query_embedding vector(1536),
  match_count int default 4
)
returns table (id bigint, content text, similarity float)
language sql stable
as $$
  select
    documents.id,
    documents.content,
    1 - (documents.embedding <=> query_embedding) as similarity
  from documents
  order by documents.embedding <=> query_embedding
  limit match_count;
$$;
