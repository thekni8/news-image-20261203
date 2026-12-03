// Entry program for the 3 December 2026 front-page image.
//
// The finished picture ships next to this file as entry.png. All this
// program has to do is place a copy of it where the runner expects to
// find it: the folder named by MAKEFUN_OUTPUT_DIR, or /output when
// that variable is not set. Only the Node standard library is used
// and nothing here touches the network.

import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const programDir = dirname(fileURLToPath(import.meta.url));
const pictureSource = join(programDir, "entry.png");

if (!existsSync(pictureSource)) {
  throw new Error(`entry.png is missing next to main.ts (looked in ${programDir})`);
}

const requestedDir = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = requestedDir && requestedDir.trim() !== "" ? requestedDir : "/output";

// Make sure the destination folder exists, then empty it of any stale
// files from an earlier run. The folder itself is left in place —
// it may be a mounted volume — only its contents are cleared.
mkdirSync(outputDir, { recursive: true });
for (const entryName of readdirSync(outputDir)) {
  rmSync(join(outputDir, entryName), { recursive: true, force: true });
}

copyFileSync(pictureSource, join(outputDir, "entry.png"));
