const assert = require("node:assert/strict");
const { compare } = require("./model");
assert.ok(compare(30, 40, 30, 15, 0).error);
assert.ok(compare(100, 1, 100, 10, 0).error);
assert.equal(compare(100, 50, 100, 50, 0).decision, "Inconclusive");
assert.equal(compare(1000, 200, 1000, 100, 0).decision, "Conversion harm");
assert.equal(
  compare(1000, 100, 1000, 200, 0.01).decision,
  "Review for rollout",
);
console.log("experiment-readout passed");
