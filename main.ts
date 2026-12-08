import fs from "node:fs";
import path from "node:path";

process.umask(0o022);

const formula =
  "You are a senior TypeScript engineer shipping production code in one pass. " +
  "Build {APP} — a {STACK} app that {FEATURES}. " +
  "Rules: strict mode on; every value typed — no `any`, no `as` casts, no `@ts-ignore`, no `@ts-expect-error`, no `eslint-disable`. " +
  "Every function returns a typed value or a typed error; never throw across a boundary. " +
  "Handle every failure (network, parse, empty, invalid input) with a named error and a user-facing message. " +
  "Write one test per behaviour first; no TODO, placeholder, or dead code. " +
  "Prove it before calling it shipped: run `npm run build`, `npm test`, `npm run lint` until all three pass with zero warnings — paste failing output, fix, re-run; never claim a fix you did not re-run. " +
  "Ship only when all three gates pass and each test names the behaviour it guards. " +
  "Ambiguous requirement? Take the strictest reading and note it in one line. " +
  "Spike variant: keep the gates, drop the tests, and label it a spike — never shipped.";

if (formula.length < 1 || formula.length > 1000 || formula.trim().length === 0) {
  throw new Error("entry text must be 1 to 1000 characters and not only whitespace");
}

const outDir = process.argv[2] || process.env.OUTPUT_DIR || "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
fs.writeFileSync(outFile, formula, "utf8");
fs.chmodSync(outFile, 0o644);
