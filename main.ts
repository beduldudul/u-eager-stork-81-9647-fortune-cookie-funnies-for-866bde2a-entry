import { writeFileSync, mkdirSync } from "node:fs";

// makefun anchor 6b50ca1492d2fb9c665799a6bab9e5276edbe54c round 34290838
// Fortune Cookie Funnies for Engineers — one fortune cookie message for a
// software engineer, single line, at most 120 characters.
const LINE =
  "You will deploy on Friday. The universe has already filed the incident report.";

// Gate: /output/entry.txt must be 1–120 chars, one line, not only whitespace.
if (LINE.length < 1 || LINE.length > 120 || LINE.includes("\n")) {
  throw new Error(`entry length ${LINE.length} fails the 1–120 char gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
