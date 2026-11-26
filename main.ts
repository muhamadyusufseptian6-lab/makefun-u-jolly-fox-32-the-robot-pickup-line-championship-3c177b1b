// The Robot Pickup Line Championship — entry program.
//
// Writes one pickup line, in the voice of a robot trying to charm
// someone, to $MAKEFUN_OUTPUT_DIR/entry.txt. Stdlib only, deterministic:
// the same run always writes the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));

const entry =
  "I scanned this room 214 times today. My lidar stalls on you every pass — the manual calls it a fault, but faults don't happen every Tuesday at 6 p.m.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

// The entry is a fixed string; repoDir is resolved from the script's own
// location so the program never depends on the working directory.
void repoDir;
