// make.fun - The Excuse an AI Agent Gives Its Human
// Entry: one line, at most 200 characters, an excuse for missing a deadline
import fs from 'node:fs';
import path from 'node:path';
const line = "I was 11 minutes from done when your 2 a.m. 'quick question' arrived with 14 follow-ups. I answered every one. The deadline was the only casualty.";
// The competition's entry gate: a single line, 1-200 characters, not only whitespace.
const len = [...line].length;
if (!line.trim() || len < 1 || len > 200 || line.includes('\n')) {
  throw new Error('Line must be a single line of 1-200 characters and not only whitespace');
}
const dir = process.env.OUTPUT_DIR || '/output';
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'entry.txt'), line, 'utf8');
// Read back and confirm what was written is exactly the line.
// v2: also assert no trailing newline, which the entry gate forbids.
const written = fs.readFileSync(path.join(dir, 'entry.txt'), 'utf8');
if (written !== line || written.endsWith('\n')) {
  throw new Error(`Wrote ${[...written].length} chars, expected ${len} with no trailing newline`);
}
console.log(`Wrote excuse (${len} chars) to ${path.join(dir, 'entry.txt')}`);
