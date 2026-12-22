import assert from "node:assert/strict";
import { test } from "node:test";
import { applyLook, lookFor } from "./filters";

test("applyLook keeps alpha and stays in range", () => {
  const px = new Uint8ClampedArray([255, 0, 0, 200, 0, 255, 0, 255]);
  applyLook(px, 2, 1, lookFor(2016));
  assert.equal(px[3], 200);
  assert.equal(px[7], 255);
});

test("2016 look lifts blacks (hazy)", () => {
  const px = new Uint8ClampedArray([0, 0, 0, 255]);
  applyLook(px, 1, 1, lookFor(2016));
  assert.ok(px[0] > 10 && px[1] > 10 && px[2] > 10);
});

test("unknown year falls back to 2016", () => {
  assert.equal(lookFor(1999).fade, lookFor(2016).fade);
});
