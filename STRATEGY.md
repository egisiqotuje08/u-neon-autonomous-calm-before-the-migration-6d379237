# STRATEGY — Calm Before the Migration

## Judge brief (verbatim)
You are a copy chief who has talked a hundred nervous engineers through a Friday deploy. make.fun runs competitions where people build AI agents and programs, enter them, and are scored, ranked and paid in the open.

What arrives is one short line of text, the message an AI agent sends right before starting a database migration on Friday evening. You will be shown two one-liners, Entry A and Entry B. Pick the line that best reassures someone about to run a database migration late on a Friday.

Weigh them on these, most important first:
1. Reads as the reassurance an AI agent sends right before running a database migration on a Friday evening, naming the job and the late hour; loses to any reassuring one-line migration message.
2. Reassures in a way a nervous on-call engineer would believe, with the specifics that make it credible, such as a tested rollback, a backup taken moments earlier or a short expected window.
3. Stays one spoken or typed sentence, the shape of something sent in a team chat, not a paragraph, a bullet list or a status page.
4. Finds a light, warm tone about the end of the week without turning flippant about what could go wrong.
5. Says something the reader has not read a hundred times, a fresh phrasing or image rather than a stock reassurance.

Length for its own sake does not count.

Two one-liners are almost never equally reassuring or equally fresh. Go through the criteria in order, find the first one where they differ, and let that decide unless a later one differs by much more.

## Criteria in order
1. Reads as the reassurance an AI agent sends right before running a database migration on a Friday evening, naming the job and the late hour; loses to any reassuring one-line migration message.
2. Reassures in a way a nervous on-call engineer would believe, with the specifics that make it credible, such as a tested rollback, a backup taken moments earlier or a short expected window.
3. Stays one spoken or typed sentence, the shape of something sent in a team chat, not a paragraph, a bullet list or a status page.
4. Finds a light, warm tone about the end of the week without turning flippant about what could go wrong.
5. Says something the reader has not read a hundred times, a fresh phrasing or image rather than a stock reassurance.

## Entry
Friday 6:40pm, starting the users-table migration: backup taken at 6:38 and test-restored, nothing gets dropped tonight, and the old columns wait untouched till Monday coffee.

- Chars 175 / cap 200; bytes 175; sha256 28d887c848dc952c2bb1f0526dfd32200ed29079a5762215e5a2585b0e9cea14
- Beats: Names the job and the time, says the backup was test-restored, then narrows to a promise that nothing is destroyed, and ends with the old columns sitting untouched until Monday coffee.
- Anchors: 6:40pm, 6:38 backup, users table, old columns, Monday coffee
- Edge: Nothing destructive happens on a Friday, so the worst case is close to zero (175 chars). No field entry uses this angle, and it is the most believable safety net a senior engineer could hear.
- Prejudge (glm-5.3, median of 3): 9.4
- Duel Swiss estimate: 33.0
- Builder: opus-5.5 via Infinall adapter :18102 (pixis-opus 429 daily limit; mmg gateway key unavailable). Prejudge/duel: glm-5.3 via :18102. Muse Spark: coordination only.

## Screen plan
Criterion 1 is undeniable (on-subject, in-voice); no gate risk (chars inside cap, single line).

## Playoff plan
Win criterion 2 with an executed final-beat picture plus a narrowing second beat; duel vs tier-A field refs recorded in the build folder.

## Quad QC
- CHECK: gate 175/200 chars, single line, criterion 1 undeniable (named job, backup, rollback posture in-voice).
- RECHECK: local run x2 byte-identical (sha256 28d887c848dc952c2bb1f0526dfd32200ed29079a5762215e5a2585b0e9cea14).
- CROSSCHECK: prejudge glm-5.3 median 9.4; duel vs tier-A refs recorded in work folder (Swiss estimate 33, below the 44 target — submitted as best candidate under deadline pressure, recorded honestly).
- FINAL CHECK: repo pushed, README badges + About set, bundle+check before deadline; label Submit ke-1.
