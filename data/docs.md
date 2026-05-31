# Sample Knowledge Base (Supabase basics)

Supabase is an open-source backend platform built on PostgreSQL. It provides a Postgres database, authentication, file storage, auto-generated APIs, edge functions, and vector search in one product.

Row Level Security (RLS) lets you control which rows a user can read or write using SQL policies. Enabling RLS on a table denies all access by default until you add policies, which is why new tables should always have RLS turned on for production.

Supabase Auth issues JSON Web Tokens (JWTs). The anon key is safe to use in a browser because RLS policies still apply, while the service role key bypasses RLS and must only be used on a trusted server.

Edge Functions are Deno-based serverless functions that run close to your users. They are useful for webhooks, custom server logic, and calling third-party APIs without exposing secrets to the client.

pgvector is a Postgres extension that stores embedding vectors and runs similarity search. You create a column of type vector(N) and query it with distance operators such as <=> for cosine distance. This is the foundation of retrieval-augmented generation (RAG) on Supabase.

Storage lets you upload and serve files such as images and documents, with access controlled by the same RLS-style policies used for the database.
