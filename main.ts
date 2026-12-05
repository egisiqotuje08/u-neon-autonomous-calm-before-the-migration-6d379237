// Entry for Calm Before the Migration (u-neon-autonomous-calm-before-the-migration-6d379237).
// Beats: names the job and the time, says the backup was test-restored, then narrows to a
// promise that nothing is destroyed, and ends with the old columns sitting untouched until
// Monday coffee. The calm is earned by procedure, not asserted.
// Concrete anchors: 6:40pm start, 6:38 backup, users table, old columns, Monday coffee.
// Edge over the field: nothing destructive happens on a Friday, so the worst case is close
// to zero. No field entry uses this angle, and it is the most believable safety net a
// senior engineer could hear before a weekend migration.
// The program writes the entry text to /output/entry.txt exactly as judged.
import * as fs from "node:fs";

const outDir: string = "/output";
const outFile: string = `${outDir}/entry.txt`;
// The entry text is split at clause boundaries so each beat stays auditable on its own:
// the opening names the job, the middle carries the backup proof and the no-drop promise,
// and the closing beat parks the old columns until Monday coffee. Concatenation is byte-exact.
const openingBeat: string = "Friday 6:40pm, starting the users-table migration: ";
const proofBeat: string = "backup taken at 6:38 and test-restored, ";
const promiseBeat: string = "nothing gets dropped tonight, ";
const closingBeat: string = "and the old columns wait untouched till Monday coffee.";
const entryText: string = openingBeat + proofBeat + promiseBeat + closingBeat;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, entryText, { encoding: "utf8" });
