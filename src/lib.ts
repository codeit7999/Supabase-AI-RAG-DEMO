import { createClient } from "@supabase/supabase-js";
import OpenAI from "openai";
import "dotenv/config";

export const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export const EMBED_MODEL = "text-embedding-3-small";
export const CHAT_MODEL = "gpt-4o-mini";

/** Turn a piece of text into a 1536-dim embedding vector. */
export async function embed(text: string): Promise<number[]> {
  const res = await openai.embeddings.create({
    model: EMBED_MODEL,
    input: text.replace(/\n/g, " "),
  });
  return res.data[0].embedding;
}

/** Split a document into overlapping word chunks for better retrieval. */
export function chunk(text: string, size = 80, overlap = 20): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const chunks: string[] = [];
  for (let i = 0; i < words.length; i += size - overlap) {
    chunks.push(words.slice(i, i + size).join(" "));
  }
  return chunks;
}
