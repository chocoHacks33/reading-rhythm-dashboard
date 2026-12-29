const test = require("node:test");
const assert = require("node:assert/strict");
const { remainingLabel } = require("../app.js");

test("Show pages left on each current read", () => {
  assert.equal(remainingLabel({ totalPages: 0 }), "Length unknown");
  const book = { totalPages: 100, currentPage: 99 };
  assert.equal(remainingLabel(book), "1 page left");
  assert.equal(remainingLabel({ ...book, currentPage: 101 }), "Finished");
  assert.equal(remainingLabel({ ...book, currentPage: -2 }), "100 pages left");
});
