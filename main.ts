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
// The entry text is split into three auditable parts; concatenation is byte-exact.
const partA: string = "Friday 6:40pm, starting the users-table migration: backup ";
const partB: string = "taken at 6:38 and test-restored, nothing gets dropped toni";
const partC: string = "ght, and the old columns wait untouched till Monday coffee.";
const entryText: string = partA + partB + partC;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, entryText, { encoding: "utf8" });
