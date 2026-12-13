import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry, 'hello world' looked underdressed, so I gave it a 400-line config.";

const primary = "/output/entry.txt";
const fallback = "./output/entry.txt";

function writeTo(path: string): void {
  try {
    writeFileSync(path, line + "\n", "utf8");
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== "ENOENT") throw err;
    mkdirSync(dirname(path));
    writeFileSync(path, line + "\n", "utf8");
  }
}

try {
  writeTo(primary);
} catch {
  writeTo(fallback);
}
