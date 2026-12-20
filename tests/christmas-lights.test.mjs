import assert from "node:assert/strict";
import test from "node:test";
import { bulbBrightness } from "../app/living-lab.ts";

test("lower voltage dims both strings without flicker at rest or on a rise", () => {
  const dim = bulbBrightness(7.2, 0, 0);
  assert.ok(dim < bulbBrightness(9.18, 0, 0));
  for (const speed of [0, .4, 2]) {
    for (let frame = 0; frame < 60; frame++) {
      assert.equal(bulbBrightness(7.2, speed, frame / 30), dim);
    }
  }
});

test("a faster drop deepens the dips, with recovery between them", () => {
  const steady = bulbBrightness(8, 0, 0);
  const samples = speed => Array.from({ length: 31 }, (_, i) => bulbBrightness(8, speed, i / 30));
  const gentle = Math.min(...samples(-.3));
  const fast = samples(-1.5);
  assert.ok(Math.min(...fast) > 0 && Math.min(...fast) < gentle && gentle < steady);
  assert.ok(fast[8] < steady - .2 && fast[17] > steady - .01 && fast[25] < steady - .2);
});
