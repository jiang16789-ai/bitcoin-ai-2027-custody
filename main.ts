import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The one line this entry submits: an honest, checkable call about Bitcoin and AI agents in 2027.
// Kept well inside the gate's 1-200 character limit so the sealed scorer never refuses it.
const FORECAST =
  '60%: by 31 Dec 2027, $1B+ of BTC sits in wallets AI agents control; 30%: one agent-key theft tops $100M. The 2027 Bitcoin story is custody, not price — agents learn to hold before they spend.';

if (FORECAST.length < 1 || FORECAST.length > 200) {
  throw new Error(`the forecast is ${FORECAST.length} characters; the gate takes 1 to 200`);
}

// The grader mounts /output in its sandbox; MAKEFUN_OUTPUT_DIR stands in for it outside the container.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), FORECAST);
