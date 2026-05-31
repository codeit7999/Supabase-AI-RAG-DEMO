// Retrieval-augmented answer: embed the question, find the most similar
// chunks via pgvector, then ask the LLM using only that context.
import { supabase, openai, embed, CHAT_MODEL } from "./lib.js";

export async function ask(question: string): Promise<string> {
  const queryEmbedding = await embed(question);

  const { data: matches, error } = await supabase.rpc("match_documents", {
    query_embedding: queryEmbedding,
    match_count: 4,
  });
  if (error) throw error;

  const context = (matches ?? []).map((m: any) => m.content).join("\n---\n");

  const res = await openai.chat.completions.create({
    model: CHAT_MODEL,
    temperature: 0,
    messages: [
      {
        role: "system",
        content:
          "You are a helpful assistant. Answer ONLY from the provided context. " +
          "If the answer is not in the context, say you don't know.",
      },
      { role: "user", content: `Context:\n${context}\n\nQuestion: ${question}` },
    ],
  });

  return res.choices[0].message.content ?? "";
}

// Allow running directly: `npm run ask -- "your question"`
const q = process.argv.slice(2).join(" ");
if (q) ask(q).then((a) => console.log("\n" + a + "\n"));
