"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const data = require("../src/story-data.js");
const { validateStory } = require("../src/story-validator.js");
function invalid(mutate, pattern) {
  const story = structuredClone(data); mutate(story);
  const result = validateStory(story);
  assert.equal(result.valid, false);
  assert.match(result.errors.join("\n"), pattern);
}
test("placeholder graph validates and reports its intentional loop", () => {
  const result = validateStory(data);
  assert.equal(result.valid, true); assert.match(result.warnings.join(" "), /Cycle/);
});
test("duplicate node IDs", () => invalid(story => story.nodes.push(story.nodes[0]), /Duplicate node id/));
test("missing start node", () => invalid(story => story.startNodeId = "missing", /Start node/));
test("missing target", () => invalid(story => story.nodes[0].choices[0].targetNodeId = "missing", /target "missing"/));
for (const field of ["id", "title", "text", "type", "choices"]) test(`missing node ${field}`, () => invalid(story => delete story.nodes[0][field], new RegExp(field)));
for (const field of ["id", "text", "targetNodeId"]) test(`missing choice ${field}`, () => invalid(story => delete story.nodes[0].choices[0][field], /missing/));
test("duplicate choice ID", () => invalid(story => story.nodes[0].choices.push(story.nodes[0].choices[0]), /duplicate choice/));
test("ending cannot contain choices", () => invalid(story => story.nodes[4].choices = [story.nodes[0].choices[0]], /Ending .*no choices/));
test("scene cannot silently dead-end", () => invalid(story => story.nodes[0].choices = [], /at least one choice/));
test("unreachable nodes are actionable warnings", () => {
  const story = structuredClone(data); story.nodes.push({ id: "isolated", type: "ending", title: "Placeholder", text: "Placeholder", choices: [] });
  const report = validateStory(story); assert.equal(report.valid, true);
  assert.match(report.warnings.join(" "), /isolated.*unreachable/);
});
test("unknown variable", () => invalid(story => story.nodes[0].choices[0].effects[0].variable = "missing", /unknown state variable/));
test("unknown operation", () => invalid(story => story.nodes[0].choices[0].effects[0].operation = "execute", /operation/));
test("effect type mismatch", () => invalid(story => story.nodes[0].choices[0].effects[0].value = 3, /match/));
test("adding to boolean", () => invalid(story => story.nodes[0].choices[0].effects[0].operation = "add", /numeric/));
test("unknown comparison", () => invalid(story => story.nodes[3].choices[0].conditions[0].operator = "execute", /operator/));
test("numeric comparison against boolean", () => invalid(story => story.nodes[3].choices[0].conditions[0].operator = "gt", /numeric/));
test("condition arrays are required", () => invalid(story => story.nodes[3].choices[0].conditions = "flagA", /array/));
test("metadata science note must be text", () => invalid(story => story.nodes[0].metadata.scienceNote = {}, /scienceNote/));
test("nonfinite numbers are rejected", () => invalid(story => story.initialState.counterA = Infinity, /finite/));
test("unsafe state names are rejected", () => invalid(story => story.initialState.constructor = false, /safe variable/));
test("malformed data returns clear errors instead of throwing", () => {
  for (const source of [null, [], {}, { nodes: [null, false, 4] }, { ...structuredClone(data), nodes: [{ id: "x", choices: [null] }] }]) {
    const report = validateStory(source); assert.equal(report.valid, false); assert.ok(report.errors.length);
  }
});
