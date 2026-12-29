const test = require("node:test");
const assert = require("node:assert/strict");
const { formatDate } = require("../app.js");

test("Reject impossible reading dates and include the year", () => {
  assert.equal(formatDate("2026-02-29"), "Unknown date");
  assert.equal(formatDate("2026-04-31"), "Unknown date");
  assert.match(formatDate("2024-02-29"), /29 Feb 2024/);
});
