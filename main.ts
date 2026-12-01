// Pitch a Game in One Line — "Mothlight".
// The pitch names the game, its genre (stealth) and its twist in one
// breath: you are not the hunter or the hero, you are the moth.
// The concrete moment of play — dodging the swatter, seducing the
// porch lamp, hunting the one light that never goes out — is the hook
// an acquisitions editor can picture in a single read. No hype, no
// filler: every word is either the game, the role, or the play.

import * as fs from "node:fs";
import * as path from "node:path";

type PitchSettings = {
  // Note: the em dash counts as a single character under the 140-char gate.
  pitchText: string;
  maxChars: number;
  minChars: number;
  outPath: string;
};

const pitchSettings: PitchSettings = {
  pitchText:
    "'Mothlight': a stealth game where you're the moth — dodge the swatter, seduce the porch lamp, and find the one light that never goes out.",
  maxChars: 140,
  minChars: 1,
  outPath: process.argv[2] ?? "/output/entry.txt",
};

function validate(candidate: string, cfg: PitchSettings): string {
  const trimmed = candidate.trim();
  if (trimmed.length < cfg.minChars) {
    throw new Error(`entry is empty after trimming (min ${cfg.minChars} char)`);
  }
  if ([...trimmed].length > cfg.maxChars) {
    throw new Error(
      `entry is ${[...trimmed].length} chars, over the ${cfg.maxChars} cap`,
    );
  }
  if (!/\S/.test(trimmed)) {
    throw new Error("entry must contain non-whitespace text");
  }
  // Guard: the gate reads one line, so a stray newline would break it.
  // (The pitch is checked as written; no word is added or removed here.)
  if (/[\r\n]/.test(candidate)) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

function emitPitch(cfg: PitchSettings): void {
  const line = validate(cfg.pitchText, cfg);
  const target = path.resolve(cfg.outPath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, line, "utf8");
  console.log(`wrote ${[...line].length} chars to ${target}`);
}

emitPitch(pitchSettings);
