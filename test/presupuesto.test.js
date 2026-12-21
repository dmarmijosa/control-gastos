import { test } from "node:test";
import assert from "node:assert/strict";
import { convertirACentimos } from "../src/presupuesto.js";

test("convierte enteros y decimales sin redondear", () => {
  assert.equal(convertirACentimos("100"), 10000);
  assert.equal(convertirACentimos(" 12,3 "), 1230);
  assert.equal(convertirACentimos("12.34"), 1234);
  assert.equal(convertirACentimos("0,01"), 1);
  assert.equal(convertirACentimos("999999999,99"), 99999999999);
});

test("rechaza importes no válidos, ambiguos o fuera de rango", () => {
  for (const importe of ["", "0", "0,00", "-1", "1e2", "Infinity", "0x10", "1,234", "1.200,50", "1000000000"]) {
    assert.equal(convertirACentimos(importe), null, importe);
  }
});
