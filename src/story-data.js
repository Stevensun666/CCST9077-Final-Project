/* Edit this file to replace the entire demo. See docs/STORY_AUTHORING.md.
   All content below is explicitly placeholder content, not the team's storyline. */
(function (root) {
  "use strict";
  const story = {
    id: "ccst9077-placeholder",
    version: 1,
    startNodeId: "scene-01",
    initialState: { flagA: false, counterA: 0 },
    stateLabels: { flagA: "Flag A", counterA: "Counter A" },
    nodes: [
      {
        id: "scene-01", title: "Scene 01", type: "scene",
        text: "Placeholder · Start scene.\n\nChoose either route to test branching. Both routes lead to Scene 02, where your earlier decision changes the available choices.",
        metadata: { scienceNote: "", lectureReference: "" },
        choices: [
          { id: "decision-a", text: "Decision A", targetNodeId: "branch-a",
            effects: [{ variable: "flagA", operation: "set", value: true }, { variable: "counterA", operation: "add", value: 2 }] },
          { id: "decision-b", text: "Decision B", targetNodeId: "branch-b",
            effects: [{ variable: "counterA", operation: "add", value: 1 }] }
        ]
      },
      {
        id: "branch-a", title: "Branch A", type: "scene",
        text: "Placeholder · Route A.\n\nFlag A is now enabled and Counter A has increased by two. Continue to the shared scene.",
        metadata: {},
        choices: [{ id: "continue-a", text: "Continue to Scene 02", targetNodeId: "scene-02" }]
      },
      {
        id: "branch-b", title: "Branch B", type: "scene",
        text: "Placeholder · Route B.\n\nFlag A remains disabled and Counter A has increased by one. Continue to the shared scene.",
        metadata: {},
        choices: [{ id: "continue-b", text: "Continue to Scene 02", targetNodeId: "scene-02" }]
      },
      {
        id: "scene-02", title: "Scene 02", type: "scene",
        text: "Placeholder · Shared scene.\n\nThe two branches meet here. Ending A is available only after Decision A. Ending B is always available. An optional counter adjustment demonstrates a third choice and a deliberate loop.",
        metadata: {},
        choices: [
          { id: "finish-a", text: "Choose Ending A", targetNodeId: "ending-a",
            conditions: [{ variable: "flagA", operator: "eq", value: true }, { variable: "counterA", operator: "gte", value: 2 }] },
          { id: "finish-b", text: "Choose Ending B", targetNodeId: "ending-b" },
          { id: "adjust", text: "Decrease Counter A by one", targetNodeId: "scene-02", unavailable: "disable",
            lockedText: "Counter A must be greater than zero.",
            conditions: [{ variable: "counterA", operator: "gt", value: 0 }],
            effects: [{ variable: "counterA", operation: "add", value: -1 }] }
        ]
      },
      {
        id: "ending-a", title: "Ending A", type: "ending",
        text: "Placeholder · Ending A reached.\n\nThis is a technical demonstration of a state-dependent ending. Replace this text with the team's reviewed story content.",
        choices: [], metadata: {}
      },
      {
        id: "ending-b", title: "Ending B", type: "ending",
        text: "Placeholder · Ending B reached.\n\nThis is the alternative demonstration ending. Replace this text with the team's reviewed story content.",
        choices: [], metadata: {}
      }
    ]
  };
  if (typeof module === "object" && module.exports) module.exports = story;
  else root.QuantumStoryData = story;
})(globalThis);
