import test from "node:test";
import assert from "node:assert/strict";
import { buildTransactionsCsv } from "./exportUtils.js";

test("creates a CSV header and transaction row", () => {
  const csv = buildTransactionsCsv([
    {
      date: "2026-12-21",
      amount: 450,
      category: "Food",
      type: "Expense",
      note: "Lunch",
      paymentMethod: "UPI",
    },
  ]);

  assert.equal(
    csv,
    "Date,Amount,Category,Type,Note,Payment Method\r\n2026-12-21,450,Food,Expense,Lunch,UPI"
  );
});

test("escapes commas, quotes, and line breaks in CSV values", () => {
  const csv = buildTransactionsCsv([
    {
      date: "2026-12-21",
      amount: 100,
      category: "Food, Dining",
      type: "Expense",
      note: 'Cafe says "fresh"\nmeal',
      paymentMethod: "UPI",
    },
  ]);

  assert.equal(
    csv,
    'Date,Amount,Category,Type,Note,Payment Method\r\n2026-12-21,100,"Food, Dining",Expense,"Cafe says ""fresh""\nmeal",UPI'
  );
});

test("writes empty cells for missing optional values", () => {
  const csv = buildTransactionsCsv([{ date: "2026-12-21", amount: 50 }]);

  assert.equal(
    csv,
    "Date,Amount,Category,Type,Note,Payment Method\r\n2026-12-21,50,,,,"
  );
});
