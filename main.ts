// The Hundred-Play Pitch Jam — entry program (Node 22, standard library only).
// Writes one original four-line game pitch to /output/entry.txt:
// Name, Hook (one sentence), Core loop (the first 30 seconds), Why replay.
// Deterministic: the same text on every run, no network, no randomness.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "Unsubscribe",
  "You are the last human support agent at a subscription service for monsters, and every cancellation is a negotiation with something that refuses to let go.",
  "In the first thirty seconds you open a shrieking ticket, read what the vampire actually wants, and choose one of three replies: refund, stall, or hang up and hope.",
  "Each shift shuffles new monsters, cursed perks, and old grudges, and the customers you wronged remember you next run, so no two shifts end the same way.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");

// Local early warning only; the sealed gate decides.
const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length > 800) console.error(`gate: entry is ${ENTRY.length} chars (max 800)`);
if (words > 120) console.error(`gate: entry is ${words} words (max 120)`);
