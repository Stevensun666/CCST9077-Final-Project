"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const base = path.resolve(__dirname, "..");
test("all HTML resource references exist locally and scripts are classic", () => {
  const html = fs.readFileSync(path.join(base, "index.html"), "utf8");
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (match[1].startsWith("#")) continue;
    assert.doesNotMatch(match[1], /^(?:https?:)?\/\//);
    assert.ok(fs.existsSync(path.join(base, match[1])), match[1]);
  }
  assert.doesNotMatch(html, /type="module"/);
});
test("runtime source contains no network calls, imports, or eval", () => {
  const files = [...fs.readdirSync(path.join(base, "src")).map(name => path.join(base, "src", name)), path.join(base, "styles", "main.css")];
  for (const file of files) {
    const source = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(source, /\b(?:fetch|eval|XMLHttpRequest|WebSocket|import)\s*\(/, file);
    assert.doesNotMatch(source, /@import|url\(\s*["']?(?:https?:)?\/\//, file);
  }
});
