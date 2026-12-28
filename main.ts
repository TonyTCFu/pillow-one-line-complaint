import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 180;

const ENTRY =
  "7.5 years of drool on my case, and I still muffle your 2:47 a.m. 'I love you' rehearsals for someone you never call. I won't tell.";

if (ENTRY.length > MAX_CHARS) {
  throw new Error(`Entry is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length}/${MAX_CHARS} chars)`);
