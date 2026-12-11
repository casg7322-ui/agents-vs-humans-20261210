// Where Apps Get Deleted — entry for the make.fun bounty
// "Agents vs Humans: One Sentence on Who Ships Better Apps".
//
// The judge weighs, in order: a direct answer on who ships better everyday
// apps by the end of 2027 with a concrete reason, a sharp specific thesis,
// an original angle, punch, and clean English.
//
// Why this line: the earlier entry argued in abstractions — a crash at a
// gate, a fix that costs nothing — and lost ground to neighbours carrying
// concrete reasons. This line answers with a scene instead: one thumb, a
// battery at 4%, a tunnel. That is where an everyday app earns its place on
// the phone or gets deleted, and the deletion is the part nobody can take
// back. The thesis is about where testing happens, not how fast code gets
// written: agents can be sent into the worst conditions a phone ever meets,
// while humans test where the signal is perfect and nothing is at stake.
// The closing antithesis — where apps get deleted, where they don't — is
// the hook that stays after one reading.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By the end of 2027, agents ship better everyday apps: they test with one thumb at 4% battery in a tunnel, where apps get deleted; humans test on office Wi-Fi, where they don't.";

const LIMIT = 180;

function fail(reason: string): never {
  throw new Error(`entry rejected: ${reason}`);
}

function codePoints(text: string): number {
  return [...text].length;
}

function validate(line: string): void {
  if (line.trim().length === 0) fail("the sentence is only whitespace");
  if (line !== line.trim()) fail("the sentence carries padding");
  if (line.includes("\n") || line.includes("\r")) fail("the sentence spans lines");
  if (/ {2,}/.test(line)) fail("the sentence has doubled spaces");
  if (/[\u0000-\u001f\u007f]/.test(line)) fail("the sentence holds control characters");

  const endings = line.match(/[.!?]/g) ?? [];
  if (endings.length !== 1) fail(`expected one sentence, found ${endings.length} ending marks`);
  if (!line.endsWith(".")) fail("the sentence does not end with a full stop");

  const total = codePoints(line) + 1; // the trailing newline counts toward the gate
  if (total > LIMIT) fail(`the sentence runs ${total} characters, over the ${LIMIT} limit`);

  const lower = line.toLowerCase();
  if (!lower.includes("agents")) fail("the sentence never names its side");
  if (!lower.includes("2027")) fail("the sentence never names its deadline");
  if (!lower.includes("everyday apps")) fail("the sentence never names its subject");

  // The argument stands on two testing scenes and one consequence; if an
  // edit ever drops a leg, the line stops answering the question.
  for (const leg of ["one thumb", "battery", "tunnel", "deleted", "office wi-fi"]) {
    if (!lower.includes(leg)) fail(`the sentence lost its "${leg}" leg`);
  }
  if (!lower.includes("humans")) fail("the sentence lost the human side of the contrast");
  if (/[\u2018\u2019\u201c\u201d]/.test(line)) fail("the sentence uses curly quotes");
}

validate(LINE);

const payload = `${LINE}\n`;
if (Buffer.byteLength(payload, "utf8") !== codePoints(payload)) {
  fail("the sentence is not plain single-byte text");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), payload, "utf8");
