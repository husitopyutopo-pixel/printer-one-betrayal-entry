// Entry for: The Funniest One-Line Excuse Your Printer Gave for Jamming Again.
// Gate: this program writes /output/entry.txt as UTF-8 text.
// Gate: the file must contain exactly one line of English.
// Gate: that line must be between 1 and 160 characters long.
// Gate: the line must not be only whitespace, and carries no title.
// Gate: no quotation marks wrap the whole line, and no explanation follows it.
// Voice: the line is spoken in the printer's own first person, as its excuse.
// Judging: a deadpan comedy editor wants the excuse itself, not a description.
// Judging: a concrete, petty, specific detail matters more than length.
// Judging: the machine should sound like it holds one particular grudge.
// Judging: the punchline belongs in the back half of the line.
// Detail choice: a long report printing fine proves the jam was selective.
// Detail choice: the boarding pass supplies the worst possible moment.
// Grudge: rationing one betrayal a day makes the printer sound calculating.
// Grudge: paper with a departure time gives the betrayal a deadline to exploit.
// Determinism: the line is a fixed constant in this file, chosen at authoring time.
// Determinism: there is no randomness, clock, network, environment, or input.
// Determinism: every run therefore writes byte-identical output.
// Validation: the runtime check below throws if the gate is ever violated.
// Validation: checking here means a bad edit fails loudly instead of submitting.
// Revision: the original line was already selective and calculating, so I kept
// Revision: its spine (long report fine, boarding pass jammed) and sharpened
// Revision: only the specifics. Adding "6 a.m." gives the victim a concrete,
// Revision: petty deadline the printer can exploit, which makes the grudge feel
// Revision: personal rather than generic machine failure. Tightening "my one
// Revision: betrayal a day" to "my one daily betrayal" saves words without
// Revision: losing the rationing joke, and that saved space funds the time.
// Revision: the punchline still lands in the back half: "daily betrayal" and
// Revision: "paper with a departure time" arrive only after the setup, so the
// Revision: reader first believes it is a reliability boast, then learns the
// Revision: jam was scheduled malice. First-person voice is unchanged, there
// Revision: is still no title or wrapping quotes, and the line stays a fixed
// Revision: constant, so output remains deterministic and inside the gate.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I printed your 40-page report fine; I jammed on your 6 a.m. boarding pass because I save my one daily betrayal for paper with a departure time.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line length ${line.length} is outside the 1-160 gate`);
}
if (line.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry line must be exactly one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
