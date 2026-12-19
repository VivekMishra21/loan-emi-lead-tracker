import test from "node:test";
import assert from "node:assert/strict";
import { calculateEmi } from "./emi.ts";

test("EMI for 10 lakh at 10% for 12 months is about 87,916", () => {
  const { emi } = calculateEmi(1_000_000, 10, 12);
  assert.ok(Math.abs(emi - 87915.89) < 1);
});

test("zero interest splits principal evenly", () => {
  assert.equal(calculateEmi(120000, 0, 12).emi, 10000);
});

test("invalid input returns zeros", () => {
  assert.deepEqual(calculateEmi(0, 10, 12), { emi: 0, totalInterest: 0, totalPayment: 0 });
});

test("non-finite input returns zeros", () => {
  assert.deepEqual(calculateEmi(Number.NaN, 10, 12), { emi: 0, totalInterest: 0, totalPayment: 0 });
  assert.deepEqual(calculateEmi(100000, Number.POSITIVE_INFINITY, 12), { emi: 0, totalInterest: 0, totalPayment: 0 });
});
