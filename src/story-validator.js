(function (root) {
  "use strict";
  const object = value => value !== null && typeof value === "object" && !Array.isArray(value);
  const nonempty = value => typeof value === "string" && value.trim().length > 0;
  const scalar = value => typeof value === "boolean" || (typeof value === "number" && Number.isFinite(value));
  const safeKey = key => !["__proto__", "prototype", "constructor"].includes(key);

  function validateStory(story) {
    const errors = [], warnings = [];
    const error = message => errors.push(message);
    if (!object(story)) return { valid: false, errors: ["Story must be an object."], warnings };
    if (!nonempty(story.id)) error("Story needs a non-empty id.");
    if (!Number.isInteger(story.version) || story.version < 1) error("Story version must be a positive integer.");
    if (!nonempty(story.startNodeId)) error("Story needs a startNodeId.");
    if (!object(story.initialState)) error("initialState must be an object of boolean or numeric variables.");
    const initial = object(story.initialState) ? story.initialState : {};
    for (const [key, value] of Object.entries(initial)) {
      if (!safeKey(key) || !nonempty(key) || !scalar(value)) error(`initialState.${key}: use a safe variable name and a boolean or finite number.`);
    }
    if (story.stateLabels !== undefined) {
      if (!object(story.stateLabels)) error("stateLabels must be an object.");
      else for (const [key, label] of Object.entries(story.stateLabels)) {
        if (!Object.hasOwn(initial, key) || !nonempty(label)) error(`stateLabels.${key}: needs an existing variable and a non-empty label.`);
      }
    }
    if (!Array.isArray(story.nodes) || !story.nodes.length) {
      error("Story needs a non-empty nodes array.");
      return { valid: false, errors, warnings };
    }
    const nodes = new Map();
    function validateRule(rule, location, effect) {
      if (!object(rule)) { error(`${location}: must be an object.`); return; }
      if (!Object.hasOwn(initial, rule.variable) || !safeKey(rule.variable)) {
        error(`${location}: unknown state variable "${rule.variable}".`); return;
      }
      const original = initial[rule.variable];
      if (!scalar(rule.value) || typeof rule.value !== typeof original) error(`${location}: value must match the variable's boolean/numeric type.`);
      if (effect) {
        if (!["set", "add"].includes(rule.operation)) error(`${location}: operation must be set or add.`);
        if (rule.operation === "add" && typeof original !== "number") error(`${location}: add requires a numeric variable.`);
      } else {
        if (!["eq", "ne", "gt", "gte", "lt", "lte"].includes(rule.operator)) error(`${location}: unsupported condition operator.`);
        if (!["eq", "ne"].includes(rule.operator) && typeof original !== "number") error(`${location}: comparisons require a numeric variable.`);
      }
    }
    story.nodes.forEach((node, index) => {
      const location = `nodes[${index}]`;
      if (!object(node)) { error(`${location}: node must be an object.`); return; }
      if (!nonempty(node.id)) error(`${location}: missing node id.`);
      else if (nodes.has(node.id)) error(`Duplicate node id "${node.id}".`);
      else nodes.set(node.id, node);
      for (const field of ["title", "text"]) if (!nonempty(node[field])) error(`${location} (${node.id}): missing ${field}.`);
      if (!["scene", "ending"].includes(node.type)) error(`${location} (${node.id}): type must be scene or ending.`);
      if (node.metadata !== undefined) {
        if (!object(node.metadata)) error(`${location}: metadata must be an object.`);
        else for (const field of ["scienceNote", "lectureReference"]) {
          if (node.metadata[field] !== undefined && typeof node.metadata[field] !== "string") error(`${location}: metadata.${field} must be text.`);
        }
      }
      if (!Array.isArray(node.choices)) { error(`${location} (${node.id}): choices must be an array, including [] for endings.`); return; }
      if (node.type === "ending" && node.choices.length) error(`Ending "${node.id}" must have no choices.`);
      if (node.type === "scene" && !node.choices.length) error(`Scene "${node.id}" needs at least one choice. Use type ending for a terminal node.`);
      const ids = new Set();
      node.choices.forEach((choice, choiceIndex) => {
        const at = `${node.id || location}.choices[${choiceIndex}]`;
        if (!object(choice)) { error(`${at}: choice must be an object.`); return; }
        if (!nonempty(choice.id)) error(`${at}: missing choice id.`);
        else if (ids.has(choice.id)) error(`${at}: duplicate choice id "${choice.id}" in this node.`);
        ids.add(choice.id);
        if (!nonempty(choice.text)) error(`${at}: missing choice text.`);
        if (!nonempty(choice.targetNodeId)) error(`${at}: missing targetNodeId.`);
        if (choice.unavailable !== undefined && !["hide", "disable"].includes(choice.unavailable)) error(`${at}: unavailable must be hide or disable.`);
        if (choice.lockedText !== undefined && !nonempty(choice.lockedText)) error(`${at}: lockedText must be non-empty text.`);
        for (const field of ["conditions", "effects"]) {
          if (choice[field] === undefined) continue;
          if (!Array.isArray(choice[field])) error(`${at}.${field}: must be an array.`);
          else choice[field].forEach((rule, i) => validateRule(rule, `${at}.${field}[${i}]`, field === "effects"));
        }
      });
    });
    if (!nodes.has(story.startNodeId)) error(`Start node "${story.startNodeId}" does not exist.`);
    for (const node of nodes.values()) {
      for (const choice of Array.isArray(node.choices) ? node.choices : []) {
        if (object(choice) && !nodes.has(choice.targetNodeId)) error(`Node "${node.id}": target "${choice.targetNodeId}" does not exist.`);
      }
    }
    if (![...nodes.values()].some(node => node.type === "ending")) warnings.push("Story has no ending nodes.");
    // Graph reachability ignores conditions; it does not prove that a guard is satisfiable.
    const seen = new Set(), active = new Set();
    function visit(id) {
      if (!nodes.has(id)) return;
      if (active.has(id)) { warnings.push(`Cycle detected at "${id}". Check that the loop is intentional.`); return; }
      if (seen.has(id)) return;
      seen.add(id); active.add(id);
      for (const choice of Array.isArray(nodes.get(id).choices) ? nodes.get(id).choices : []) {
        if (object(choice)) visit(choice.targetNodeId);
      }
      active.delete(id);
    }
    visit(story.startNodeId);
    for (const id of nodes.keys()) if (!seen.has(id)) warnings.push(`Node "${id}" is unreachable from the start node.`);
    return { valid: errors.length === 0, errors, warnings };
  }

  class StoryValidationError extends Error {
    constructor(report) { super(report.errors.join("\n")); this.name = "StoryValidationError"; this.report = report; }
  }
  function assertValidStory(story) {
    const report = validateStory(story);
    if (!report.valid) throw new StoryValidationError(report);
    return report;
  }
  const api = { validateStory, assertValidStory, StoryValidationError };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.QuantumValidator = api;
})(globalThis);
