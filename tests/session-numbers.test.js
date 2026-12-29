const test = require("node:test");
const assert = require("node:assert/strict");
const { summarizeSessions, formatMinutes } = require("../app.js");

test("Prevent nonfinite session values from poisoning totals", () => {
  const sessions = [{ pages: Infinity, minutes: "Infinity" }, { pages: "12", minutes: 9 }];
  assert.deepEqual(summarizeSessions(sessions), { sessions: 2, pages: 12, minutes: 9, averagePages: 6 });
  assert.equal(formatMinutes(Infinity), "0m");
});
