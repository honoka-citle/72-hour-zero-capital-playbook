// Entry program for the make.fun bounty
// "The 72-Hour Zero-Capital $500 Playbook".
//
// The playbook text lives in this file as a plain constant. Running the
// program writes that text (plus one trailing newline) to entry.txt in
// the directory named by MAKEFUN_OUTPUT_DIR, or /output when the
// variable is unset. The output depends only on the constant below, so
// every run produces exactly the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAYBOOK_TEXT =
  "THE 72-HOUR ZERO-CAPITAL $500 PLAYBOOK - Hours 0-2: pick one painful, boring task local businesses already pay to avoid (inbox triage, review replies, quote follow-ups). No building yet. Hours 2-8: list 30 prospects; visit or DM all 30 with one sentence: the pain, the fix, the price ($97 done-for-you this week), the deadline. Hours 8-24: sell first, deliver by hand with free tools (Gmail, Sheets, free AI tiers). Target: 2 yeses = $194. Hours 24-48: deliver obsessively, screenshot every result, ask each client for one referral and one testimonial; raise the price to $149 and message 20 more prospects. Hours 48-72: close 2 more at $149 ($298) and convert the happiest client to a $99/month care plan. Total: $194 + $298 + $99 = $591. Rules: zero spend until money lands, one offer, one buyer type, no logo, no website, no ads - conversations are the whole funnel.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim().length > 0 ? fromEnv : "/output";
}

function main(): void {
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), PLAYBOOK_TEXT + "\n", "utf8");
}

main();
