import { test } from "node:test";
import assert from "node:assert/strict";
import { sum } from "./sum.mjs";

test("R4 fixture: sum adds two numbers @disco:tc-28ff76e5", () => {
  assert.equal(sum(1, 2), 3);
});

test("R2d fixture: sum is commutative @disco:tc-f3202d00", () => {
  assert.equal(sum(2, 5), sum(5, 2));
});
