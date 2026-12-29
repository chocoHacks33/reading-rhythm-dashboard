const test = require("node:test");
const assert = require("node:assert/strict");
const { progressPercent } = require("../app.js");

test("Reserve full reading progress for completed books", () => {
  const book = { totalPages: 500, currentPage: 499 };
  assert.equal(progressPercent(book), 99);
  assert.equal(progressPercent({ ...book, currentPage: 500 }), 100);
});
