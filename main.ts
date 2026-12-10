// Agents vs Humans — better was always about your worst app.
//
// The sentence takes the agents side, but not on the field's usual
// grounds. It does not claim agents are faster, tireless, or better
// at taste; those families fill the field (rebuild it overnight,
// test a thousand versions before lunch, never get bored of the
// boring parts) and they all argue about how apps get made. This
// line argues about what "better" means. Everyday life with a phone
// is not dragged down by your best app; it is dragged down by your
// worst one — the app that crashes at the gate when the queue is
// watching. For thirty years that app stayed broken because fixing
// it cost a team's week, and no team's week was ever spent there.
// Agent labour changes the arithmetic: fixing the gate-crashing app
// is free, so the floor of the phone rises, and the floor is what
// "better everyday apps" was always measuring. The last words carry
// the reframe — your worst app, not your best — so the sentence ends
// on the claim a reader keeps, not on the mechanism that earns it.
//
// Why this mechanism over the crowded families: accountability
// (a maker who can be sued, fired, or jailed) is already entered
// several times over, disposable one-person apps have their Mara
// at the grocery list, and the average-user persona has its twelve
// left-handed plumbers. The worst-app reframe has no entry in the
// field: nobody else defines "better" as the floor. A judge weighing
// directness first gets the answer in the opening clause — agents,
// better everyday apps, end of 2027 — then a concrete reason with a
// scene in it, then a thesis that re-reads the question. Sharp,
// specific, and hard to un-hear.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By the end of 2027, agents ship better everyday apps, because fixing the app that crashes at the gate is free — 'better' always meant your worst app, not your best.";

// The bounty gate accepts UTF-8 text of 1-180 characters in
// /output/entry.txt, not only white space, and the brief asks for
// one sentence taking a side. These checks run before anything is
// written, so a line that would fail the gate fails here first.
function validateLine(line: string): void {
  const totalChars = line.length + 1; // the file ends with one newline
  if (totalChars < 1 || totalChars > 180) {
    throw new Error(
      `expected 1-180 characters including the trailing newline, got ${totalChars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("expected visible text, got white space only");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("expected a single line, found a line break");
  }
  const marks = line.match(/[.!?]/g) ?? [];
  if (marks.length !== 1 || !/[.!?]$/.test(line)) {
    throw new Error(
      `expected one sentence closed by its only ending mark, found ${marks.length} mark(s)`,
    );
  }
}

validateLine(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${LINE}\n`, "utf8");
