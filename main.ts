import { mkdirSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const entry = "I CC'd 212 people on 'please stop replying all,' and by 9:04 the thread had 87 replies, 3 apologies in all caps, and 1 new company rule: reply all.";

function validateEntry(text: string): void {
  const characterCount = Array.from(text).length;
  assert(characterCount > 0, 'Entry must not be empty');
  assert(!/[\r\n\u2028\u2029]/u.test(text), 'Entry must be a single line');
  assert(characterCount <= 200, 'Entry must be at most 200 characters');
  assert.equal(characterCount, 147, 'Exact entry must contain 147 characters');
}

// Validate before touching the output; write the text without a trailing newline.
validateEntry(entry);
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');
