// One Image: A Friendly Robot Trying to Bake Bread
//
// Entry for the make.fun bounty
// u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef.
//
// The picture — a tiny, earnest kitchen robot dusted in flour, chef hat
// askew, proudly hoisting a hilariously lopsided sourdough loaf (one side
// ballooned, the other collapsed into a drooping flap) — ships in this
// repository as robot-baker.jpg (1024x1024 JPEG). This program simply
// writes those exact bytes to entry.png in the output directory, so every
// run produces a byte-identical image.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "robot-baker.jpg");

// The grader mounts /output; MAKEFUN_OUTPUT_DIR lets the same entry run
// locally against a scratch directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const destination = join(outputDir, "entry.png");
copyFileSync(source, destination);

// Report the shipped size so a truncated asset is obvious in the run log;
// the bytes themselves are copied untouched, keeping runs identical.
const { size } = statSync(destination);
console.log(`wrote ${destination} (${size} bytes)`);
