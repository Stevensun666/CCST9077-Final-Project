(function (root) {
  "use strict";
  const validator = typeof module === "object" && module.exports ? require("./story-validator.js") : root.QuantumValidator;
  const clone = value => JSON.parse(JSON.stringify(value));
  const SAVE_VERSION = 1;
  const MAX_HISTORY = 5000;
  const operators = {
    eq: (a, b) => a === b, ne: (a, b) => a !== b,
    gt: (a, b) => a > b, gte: (a, b) => a >= b,
    lt: (a, b) => a < b, lte: (a, b) => a <= b
  };
  class SaveError extends Error {
    constructor(code, message) { super(message); this.name = "SaveError"; this.code = code; }
  }
  class StoryEngine {
    constructor(story) {
      this.validation = validator.assertValidStory(story);
      this.story = clone(story);
      this.nodes = new Map(this.story.nodes.map(node => [node.id, node]));
      this.restart();
    }
    restart() {
      this.currentNodeId = this.story.startNodeId;
      this.state = clone(this.story.initialState);
      this.history = [];
      this.visitedNodes = [this.currentNodeId];
      return this.getSnapshot();
    }
    getNode() { return clone(this.nodes.get(this.currentNodeId)); }
    getChoices() {
      return this.getNode().choices.map(choice => {
        const available = (choice.conditions || []).every(rule => operators[rule.operator](this.state[rule.variable], rule.value));
        return { ...choice, available, visible: available || choice.unavailable === "disable" };
      });
    }
    choose(choiceId) {
      if (this.history.length >= MAX_HISTORY) throw new Error("Maximum session length reached. Export your save and restart.");
      const choice = this.getChoices().find(item => item.id === choiceId);
      if (!choice || !choice.available) throw new Error(`Choice "${choiceId}" is unavailable at "${this.currentNodeId}".`);
      const next = clone(this.state);
      for (const effect of choice.effects || []) {
        next[effect.variable] = effect.operation === "set" ? effect.value : next[effect.variable] + effect.value;
        if (typeof next[effect.variable] === "number" && !Number.isFinite(next[effect.variable])) throw new Error(`Effect overflow on "${effect.variable}".`);
      }
      this.history.push({ nodeId: this.currentNodeId, choiceId: choice.id, text: choice.text, targetNodeId: choice.targetNodeId });
      this.state = next;
      this.currentNodeId = choice.targetNodeId;
      this.visitedNodes.push(this.currentNodeId);
      return this.getSnapshot();
    }
    getSnapshot() {
      return clone({ saveVersion: SAVE_VERSION, storyId: this.story.id, storyVersion: this.story.version,
        currentNodeId: this.currentNodeId, state: this.state, history: this.history, visitedNodes: this.visitedNodes });
    }
    restore(save) {
      if (!save || typeof save !== "object" || Array.isArray(save)) throw new SaveError("invalid", "Save must be a JSON object.");
      if (save.saveVersion !== SAVE_VERSION || save.storyId !== this.story.id || save.storyVersion !== this.story.version) {
        throw new SaveError("incompatible", "This save belongs to another story or version.");
      }
      if (!Array.isArray(save.history) || save.history.length > MAX_HISTORY || !Array.isArray(save.visitedNodes)) {
        throw new SaveError("invalid", "Save history is missing or too long.");
      }
      // Replay checks that the saved state and node can actually follow from the choices.
      // Build a separate engine so failed imports leave the active session untouched.
      const replay = new StoryEngine(this.story);
      try {
        for (const entry of save.history) {
          if (!entry || entry.nodeId !== replay.currentNodeId) throw new Error("History path is inconsistent.");
          replay.choose(entry.choiceId);
          const expected = replay.history[replay.history.length - 1];
          if (entry.targetNodeId !== expected.targetNodeId || entry.text !== expected.text) throw new Error("History does not match the current story.");
        }
        const keys = Object.keys(replay.state);
        if (!save.state || typeof save.state !== "object" || Array.isArray(save.state) || Object.keys(save.state).length !== keys.length ||
            keys.some(key => !Object.hasOwn(save.state, key) || save.state[key] !== replay.state[key]) ||
            save.currentNodeId !== replay.currentNodeId || JSON.stringify(save.visitedNodes) !== JSON.stringify(replay.visitedNodes)) {
          throw new Error("Saved state or visited nodes do not match the history.");
        }
      } catch (error) { throw new SaveError("invalid", `Save cannot be restored: ${error.message}`); }
      this.currentNodeId = replay.currentNodeId;
      this.state = replay.state;
      this.history = replay.history;
      this.visitedNodes = replay.visitedNodes;
      return this.getSnapshot();
    }
  }
  const api = { StoryEngine, SaveError, SAVE_VERSION, MAX_HISTORY };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.QuantumEngine = api;
})(globalThis);
