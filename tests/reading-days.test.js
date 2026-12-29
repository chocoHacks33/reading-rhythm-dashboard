const test = require("node:test");
const assert = require("node:assert/strict");
const { sessionCaption } = require("../app.js");

test("Count distinct reading days alongside session totals", () => {
  assert.equal(sessionCaption([]), "0 sessions logged");
  const day = { date: "2026-11-01" };
  assert.equal(sessionCaption([day]), "1 session logged on 1 day");
  assert.equal(sessionCaption([day, day, {}, { date: "2026-11-02" }]), "4 sessions logged on 2 days");
});
