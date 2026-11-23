"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const data = require("../src/story-data.js");
const { StoryEngine, SAVE_VERSION } = require("../src/story-engine.js");
const story = () => structuredClone(data);
const engine = () => new StoryEngine(story());
const routeA = game => { game.choose("decision-a"); game.choose("continue-a"); };

test("new game starts with an independent initial state", () => {
  const game = engine();
  assert.equal(game.currentNodeId, "scene-01");
  assert.deepEqual(game.state, { flagA: false, counterA: 0 });
  assert.deepEqual(game.visitedNodes, ["scene-01"]);
  assert.deepEqual(game.history, []);
});
test("route A changes boolean/numeric state and merges into shared scene", () => {
  const game = engine(); routeA(game);
  assert.equal(game.currentNodeId, "scene-02");
  assert.deepEqual(game.state, { flagA: true, counterA: 2 });
  assert.equal(game.history.length, 2);
  assert.deepEqual(game.visitedNodes, ["scene-01", "branch-a", "scene-02"]);
  assert.equal(game.getChoices().filter(choice => choice.visible).length, 3);
});
test("route B merges but hides the conditional ending", () => {
  const game = engine(); game.choose("decision-b"); game.choose("continue-b");
  assert.equal(game.currentNodeId, "scene-02");
  assert.deepEqual(game.state, { flagA: false, counterA: 1 });
  assert.equal(game.getChoices().find(choice => choice.id === "finish-a").visible, false);
  assert.throws(() => game.choose("finish-a"), /unavailable/);
});
test("numeric decrement changes guards and disables a visible choice", () => {
  const game = engine(); routeA(game); game.choose("adjust");
  assert.equal(game.state.counterA, 1);
  assert.equal(game.getChoices().find(choice => choice.id === "finish-a").available, false);
  game.choose("adjust");
  const choice = game.getChoices().find(choice => choice.id === "adjust");
  assert.equal(choice.visible, true); assert.equal(choice.available, false);
  const before = game.getSnapshot();
  assert.throws(() => game.choose("adjust"), /unavailable/);
  assert.deepEqual(game.getSnapshot(), before);
});
for (const ending of ["a", "b"]) test(`ending ${ending.toUpperCase()} is reachable and terminal`, () => {
  const game = engine(); routeA(game); game.choose(`finish-${ending}`);
  assert.equal(game.getNode().type, "ending");
  assert.equal(game.currentNodeId, `ending-${ending}`);
  assert.deepEqual(game.getChoices(), []);
  assert.throws(() => game.choose("finish-b"), /unavailable/);
});
test("restart resets every part of a completed session", () => {
  const game = engine(); routeA(game); game.choose("finish-a"); game.restart();
  assert.deepEqual(game.getSnapshot(), engine().getSnapshot());
});
test("state, nodes, and snapshots do not mutate source story data", () => {
  const source = story(), game = new StoryEngine(source);
  source.nodes[0].title = "changed outside";
  game.getNode().choices.length = 0;
  game.getSnapshot().state.counterA = 99;
  assert.equal(game.getNode().title, "Scene 01");
  assert.equal(game.getChoices().length, 2);
  assert.equal(game.state.counterA, 0);
});
test("unknown choice is rejected without changes", () => {
  const game = engine(), before = game.getSnapshot();
  assert.throws(() => game.choose("does-not-exist"), /unavailable/);
  assert.deepEqual(game.getSnapshot(), before);
});
test("all numeric operators and set effects work", () => {
  for (const [operator, value, expected] of [["eq",0,true],["ne",0,false],["gt",-1,true],["gte",0,true],["lt",1,true],["lte",0,true]]) {
    const source = story();
    source.nodes[0].choices[0].conditions = [{ variable: "counterA", operator, value }];
    const game = new StoryEngine(source);
    assert.equal(game.getChoices()[0].available, expected, operator);
  }
  const source = story();
  source.nodes[0].choices[0].effects = [{ variable: "counterA", operation: "set", value: -3 }, { variable: "flagA", operation: "set", value: true }, { variable: "flagA", operation: "set", value: false }];
  const game = new StoryEngine(source); game.choose("decision-a");
  assert.deepEqual(game.state, { flagA: false, counterA: -3 });
});
test("overflow does not partially apply a choice", () => {
  const source = story(); source.initialState.counterA = Number.MAX_VALUE;
  source.nodes[0].choices[0].effects.push({ variable: "counterA", operation: "add", value: Number.MAX_VALUE });
  const game = new StoryEngine(source), before = game.getSnapshot();
  assert.throws(() => game.choose("decision-a"), /overflow/);
  assert.deepEqual(game.getSnapshot(), before);
});
test("save roundtrip replays branches, loops, and endings", () => {
  const game = engine(); routeA(game); game.choose("adjust"); game.choose("finish-b");
  const restored = engine(); restored.restore(JSON.parse(JSON.stringify(game.getSnapshot())));
  assert.deepEqual(restored.getSnapshot(), game.getSnapshot());
});
for (const field of ["saveVersion", "storyVersion", "storyId"]) test(`save rejects incompatible ${field}`, () => {
  const game = engine(), save = game.getSnapshot(); save[field] = field === "storyId" ? "another-story" : 999;
  assert.throws(() => game.restore(save), error => error.code === "incompatible");
  assert.equal(game.getSnapshot().saveVersion, SAVE_VERSION);
});
for (const corruption of ["state", "node", "path", "choice", "label", "target", "visited", "history"]) {
  test(`corrupt ${corruption} cannot overwrite a live session`, () => {
    const game = engine(); routeA(game);
    const before = game.getSnapshot(), save = structuredClone(before);
    if (corruption === "state") save.state.counterA = 42;
    if (corruption === "node") save.currentNodeId = "ending-a";
    if (corruption === "path") save.history[0].nodeId = "branch-b";
    if (corruption === "choice") save.history[0].choiceId = "finish-a";
    if (corruption === "label") save.history[0].text = "forged";
    if (corruption === "target") save.history[0].targetNodeId = "ending-a";
    if (corruption === "visited") save.visitedNodes = [];
    if (corruption === "history") save.history = null;
    assert.throws(() => game.restore(save), error => error.code === "invalid");
    assert.deepEqual(game.getSnapshot(), before);
  });
}
test("invalid story cannot construct an engine", () => {
  const source = story(); source.nodes[0].choices[0].targetNodeId = "missing";
  assert.throws(() => new StoryEngine(source), /target "missing"/);
});
