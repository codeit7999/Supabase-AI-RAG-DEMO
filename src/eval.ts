// A tiny "eval-first" harness: run a fixed set of questions through the RAG
// pipeline and check whether each answer contains the expected keywords.
// This is how you measure AI quality and catch regressions over time.
import { ask } from "./ask.js";

type Case = { question: string; expected: string[] };

const cases: Case[] = [
  { question: "What key does the service role key bypass?", expected: ["RLS", "row level security"] },
  { question: "What extension is used for vector similarity search?", expected: ["pgvector"] },
  { question: "What runtime do Edge Functions use?", expected: ["Deno"] },
  { question: "Is the anon key safe to use in a browser?", expected: ["yes", "safe", "RLS"] },
];

function passes(answer: string, expected: string[]): boolean {
  const a = answer.toLowerCase();
  return expected.some((k) => a.includes(k.toLowerCase()));
}

async function main() {
  let passed = 0;
  console.log("Running eval...\n");
  for (const c of cases) {
    const answer = await ask(c.question);
    const ok = passes(answer, c.expected);
    if (ok) passed++;
    console.log(`${ok ? "PASS" : "FAIL"}  ${c.question}`);
    if (!ok) console.log(`      got: ${answer.slice(0, 120)}...`);
  }
  const score = ((passed / cases.length) * 100).toFixed(0);
  console.log(`\nScore: ${passed}/${cases.length} (${score}%)`);
}

main().catch((e) => { console.error(e); process.exit(1); });
