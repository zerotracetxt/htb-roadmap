"use strict";
const assert = require("node:assert/strict");
const test = require("node:test");
const { shouldFallbackToGet, trimMarkdownPunctuation } = require("../scripts/check-links.js");

test("link checker strips sentence punctuation and unmatched Markdown delimiters", () => {
  assert.equal(trimMarkdownPunctuation("https://example.org/page."), "https://example.org/page");
  assert.equal(trimMarkdownPunctuation("https://example.org/path_(topic)"), "https://example.org/path_(topic)");
  assert.equal(trimMarkdownPunctuation("https://example.org/page)"), "https://example.org/page");
});

test("link checker retries GET when HEAD is rejected or falsely reports not found", () => {
  for (const status of [403, 404, 405, 501]) assert.equal(shouldFallbackToGet(status), true);
  for (const status of [200, 301, 500]) assert.equal(shouldFallbackToGet(status), false);
});
