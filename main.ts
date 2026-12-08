// The Daily Solana Research Formula — the entry program (Node 22, standard library only).
//
// Writes the formula text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// outside the grader's container). The run is deterministic: the same program always
// writes the same bytes. No network, no clock, no randomness anywhere in the program.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 600 characters, not only
// whitespace. This entry is 594 characters / 594 bytes / 94 words.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'Daily Solana Research Formula - runs 06:00 UTC via cron. ' +
  '1) Ingest: Birdeye price/volume, Helius RPC (tx counts, new mints), Solscan holders, ' +
  'LunarCrush social volume, CoinGecko SOL price. ' +
  '2) Score each token 0-100: +30 volume >3x 7d median, +25 holders +5%/day, ' +
  '+20 dev activity (GitHub commits, Helius deploys), +15 sentiment z>2, ' +
  '-20 top-10 holders >40% or mint authority live. ' +
  '3) Alert: score >=70 or any red flag (freeze authority, RugCheck honeypot) -> Telegram, ' +
  'max 1/token/6h, digest 18:00 UTC. ' +
  '4) Fail-safe: 429 -> backoff, 3 retries, cache last snapshot, page if data missing >15 min.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

process.stdout.write(
  `solana research formula: wrote ${join(out, 'entry.txt')} (${ENTRY.length} characters, ${Buffer.byteLength(ENTRY, 'utf8')} bytes)\n`,
);
