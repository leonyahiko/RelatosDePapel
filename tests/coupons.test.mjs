import assert from "node:assert/strict"
import { test } from "node:test"
import { evaluateCoupon } from "../src/pages/carrito/utils/couponRules.js"
import { normalizeCouponEntry } from "../src/pages/carrito/utils/couponNormalize.js"

const percentage = { code: "TEST15", type: "percentage", value: 15, active: true }

test("discountPercentage del JSON del equipo se normaliza a reglas porcentuales", () => {
  const normalized = normalizeCouponEntry({
    id: "coupon-003",
    code: "TRAMA15",
    discountPercentage: 15,
    active: true,
  })
  assert.ok(normalized)
  assert.equal(normalized.type, "percentage")
  assert.equal(normalized.value, 15)
  const result = evaluateCoupon([normalized], "trama15", 10000)
  assert.equal(result.status, "valid")
  assert.equal(result.discountCents, 1500)
  assert.equal(result.totalCents, 8500)
})

test("cupón porcentual normalizado y redondeo en céntimos", () => {
  const result = evaluateCoupon([percentage], " test15 ", 5325)
  assert.equal(result.status, "valid")
  assert.equal(result.discountCents, 799)
  assert.equal(result.totalCents, 4526)
  assert.equal(result.code, "TEST15")
})

test("importe fijo se limita al subtotal, sin totales negativos", () => {
  const fixed = { ...percentage, type: "fixed", value: 100 }
  assert.equal(evaluateCoupon([fixed], "TEST15", 1850).totalCents, 0)
})

test("sin archivo, desconocido, duplicado, inactivo y vacío no aplican descuentos", () => {
  assert.equal(evaluateCoupon([], "TEST15", 1850).status, "invalid")
  assert.equal(evaluateCoupon([percentage], "OTHER", 1850).discountCents, 0)
  assert.equal(evaluateCoupon([percentage, percentage], "TEST15", 1850).status, "invalid")
  assert.equal(evaluateCoupon([{ ...percentage, active: false }], "TEST15", 1850).status, "inactive")
  assert.equal(evaluateCoupon([percentage], "TEST15", 0).status, "empty")
})

test("vigencia por fecha incluye todo el día UTC y se rechaza después", () => {
  const coupon = { ...percentage, expiresAt: "2026-12-31" }
  assert.equal(evaluateCoupon([coupon], "TEST15", 1850, Date.parse("2026-12-31T23:59:59Z")).status, "valid")
  assert.equal(evaluateCoupon([coupon], "TEST15", 1850, Date.parse("2027-01-01T00:00:00Z")).status, "expired")
})

test("subtotal mínimo se reevalúa al cambiar cantidades", () => {
  const coupon = { ...percentage, minSubtotal: 30 }
  assert.equal(evaluateCoupon([coupon], "TEST15", 3700).status, "valid")
  assert.equal(evaluateCoupon([coupon], "TEST15", 1850).status, "minimum")
  assert.equal(evaluateCoupon([coupon], "TEST15", 1850).totalCents, 1850)
})

test("configuración incorrecta se rechaza sin alterar el subtotal", () => {
  for (const change of [{ type: "other" }, { value: -1 }, { value: 101 }, { value: "15" }, { expiresAt: "invalid" }, { expiresAt: 42 }, { minSubtotal: -1 }]) {
    const result = evaluateCoupon([{ ...percentage, ...change }], "TEST15", 1850)
    assert.equal(result.status, "invalid")
    assert.equal(result.totalCents, 1850)
  }
})
