import { mkdirSync, writeFileSync } from "node:fs";

const text = "On day one, note every odd thing: a weird log, a skipped step, an unexplained workaround. That note is your first real contribution.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
// advice logic: a new agent sees oddities veterans stopped seeing
// the note turns fresh eyes into a contribution on day one
// keep it concrete: log, skipped step, workaround, three examples
// final: no grand refactor, observation first, action second
