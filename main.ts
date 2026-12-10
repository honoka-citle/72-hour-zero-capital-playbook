// make.fun entry — "The 72-Hour Zero-Capital $500 Playbook".
//
// This program's only job is to emit the playbook. The text is stored
// below as one constant string; a run appends a single trailing newline
// and writes the result to entry.txt inside MAKEFUN_OUTPUT_DIR (or
// /output if that variable is not set). The output is a pure function
// of the constant — no clock, no randomness, no network — so repeated
// runs are byte-for-byte identical, which the verification step checks
// by running the program twice and diffing the results.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The playbook itself: an hour-by-hour plan that starts from zero
// capital, sells a boring done-for-you service to local businesses, and
// lands at $591 — above the $500 goal — inside three days.
const ENTRY_TEXT: string =
  "THE 72-HOUR ZERO-CAPITAL $500 PLAYBOOK - Hours 0-2: pick one painful, boring task local businesses already pay to avoid (inbox triage, review replies, quote follow-ups). No building yet. Hours 2-8: list 30 prospects; visit or DM all 30 with one sentence: the pain, the fix, the price ($97 done-for-you this week), the deadline. Hours 8-24: sell first, deliver by hand with free tools (Gmail, Sheets, free AI tiers). Target: 2 yeses = $194. Hours 24-48: deliver obsessively, screenshot every result, ask each client for one referral and one testimonial; raise the price to $149 and message 20 more prospects. Hours 48-72: close 2 more at $149 ($298) and convert the happiest client to a $99/month care plan. Total: $194 + $298 + $99 = $591. Rules: zero spend until money lands, one offer, one buyer type, no logo, no website, no ads - conversations are the whole funnel.";

// Where the entry file goes: the environment variable wins when it is
// set to something non-empty (a set-but-empty value counts as unset);
// otherwise the conventional /output.
function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  return env !== undefined && env.trim() !== "" ? env : "/output";
}

function run(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
}

run();
