import { test } from "node:test";
import assert from "node:assert/strict";
import { wrapText } from "./greeting";

const m = (s: string) => s.length * 10;

test("wraps on word boundaries", () => {
  assert.deepEqual(wrapText("aaa bbb ccc", 70, m), ["aaa bbb", "ccc"]);
});
test("keeps explicit newlines", () => {
  assert.deepEqual(wrapText("a\nb", 100, m), ["a", "b"]);
});
test("hard-splits over-long words", () => {
  const lines = wrapText("abcdefghij", 50, m);
  assert.ok(lines.every((l) => m(l) <= 50));
  assert.equal(lines.join(""), "abcdefghij");
});
