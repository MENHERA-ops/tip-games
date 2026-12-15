// Run: node --test
const test = require("node:test");
const assert = require("node:assert");
const { paypalUrl } = require("../shared.js");

test("PayPal link carries the exact tip amount", () => {
  for(const amt of [1, 12, 12.5, 150]){
    const q = new URL(paypalUrl(amt)).searchParams;
    assert.strictEqual(q.get("amount"), String(amt));
    assert.strictEqual(q.get("business"), "GCA6LB3DXBTAU");
    assert.strictEqual(q.get("currency_code"), "USD");
  }
});

test("PayPal link reports the payment to the advent stocking", () => {
  const q = new URL(paypalUrl(41, "slots")).searchParams;
  assert.strictEqual(q.get("notify_url"), "https://advent.malice.love/hook/paypal");
  assert.strictEqual(q.get("custom"), "slots");
  assert.strictEqual(q.get("item_name"), "Cosplay fund tip");
});
