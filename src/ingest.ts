// Reads data/docs.md, splits it into chunks, embeds each chunk,
// and stores them in the `documents` table in Supabase.
import { readFileSync } from "node:fs";
import { supabase, embed, chunk } from "./lib.js";

async function main() {
  const raw = readFileSync(new URL("../data/docs.md", import.meta.url), "utf8");
  const chunks = chunk(raw);
  console.log(`Embedding ${chunks.length} chunks...`);

  for (const content of chunks) {
    const embedding = await embed(content);
    const { error } = await supabase.from("documents").insert({ content, embedding });
    if (error) throw error;
  }
  console.log("Done. Knowledge base is ready to query.");
}

main().catch((e) => { console.error(e); process.exit(1); });
