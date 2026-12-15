// Missed 9 AM call excuse — one domestic disaster, timed three minutes
// too well: the bins, the slippers, and a phone ringing behind glass.
import { mkdirSync, writeFileSync } from "node:fs";

const mishap = "I locked myself out with the bins at 8:57";
const costume = "in slippers";
const sting = "watching my phone ring through the window";

const excuse = `Sorry — ${mishap}, ${costume}, ${sting}.`;

// Guard the gate: a single line of 1–120 characters, exactly as composed.
if (excuse.includes("\n") || [...excuse].length !== 106) {
  throw new Error(`excuse drifted: ${[...excuse].length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
