"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { SaveStorage } = require("../src/storage.js");
const { StoryEngine } = require("../src/story-engine.js");
const data = require("../src/story-data.js");
function memory() {
  const values = new Map();
  return { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: key => values.delete(key) };
}
test("save persists across storage wrappers and restores into engine", () => {
  const backend = memory(), game = new StoryEngine(data); game.choose("decision-a");
  const storage = new SaveStorage("test", () => backend);
  assert.equal(storage.load().status, "empty");
  assert.equal(storage.save(game.getSnapshot()).status, "ok");
  const fresh = new SaveStorage("test", () => backend), restored = new StoryEngine(data);
  restored.restore(fresh.load().save);
  assert.deepEqual(restored.getSnapshot(), game.getSnapshot());
});
test("clear only removes the project's save", () => {
  const backend = memory(); backend.setItem("other", "keep");
  const storage = new SaveStorage("test", () => backend); storage.save({ example: true });
  assert.equal(storage.clear().status, "ok"); assert.equal(storage.load().status, "empty");
  assert.equal(backend.getItem("other"), "keep");
});
test("invalid JSON is reported and retained until explicit replacement", () => {
  const backend = memory(); backend.setItem("test", "{broken");
  const storage = new SaveStorage("test", () => backend);
  assert.equal(storage.load().status, "invalid"); assert.equal(backend.getItem("test"), "{broken");
});
test("localStorage getter denial degrades safely", () => {
  const storage = new SaveStorage("test", () => { throw new Error("SecurityError"); });
  assert.equal(storage.available, false);
  for (const result of [storage.load(), storage.save({}), storage.clear()]) assert.equal(result.status, "unavailable");
});
for (const method of ["getItem", "setItem", "removeItem"]) test(`${method} exception degrades safely`, () => {
  const backend = memory(); backend[method] = () => { throw new Error("blocked or quota exceeded"); };
  const storage = new SaveStorage("test", () => backend);
  const result = method === "getItem" ? storage.load() : method === "setItem" ? storage.save({}) : storage.clear();
  assert.equal(result.status, "unavailable"); assert.equal(storage.available, false);
});
