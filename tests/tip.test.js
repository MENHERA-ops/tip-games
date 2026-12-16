// Run: node --test
const test = require("node:test");
const assert = require("node:assert");
const { tipUrl, TIP_PAGE } = require("../shared.js");

test("tip link opens malice's Throne page", () => {
  for(const amt of [1, 12, 12.5, 150]) assert.strictEqual(tipUrl(amt), "https://throne.com/malice_msgk");
  assert.strictEqual(TIP_PAGE, "https://throne.com/malice_msgk");
});
