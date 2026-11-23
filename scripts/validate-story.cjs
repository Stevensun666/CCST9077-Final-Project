"use strict";
const { validateStory } = require("../src/story-validator.js");
const report = validateStory(require("../src/story-data.js"));
for (const message of report.errors) console.error(`ERROR: ${message}`);
for (const message of report.warnings) console.warn(`WARNING: ${message}`);
console.log(report.valid ? "Story data is valid." : "Fix the errors in src/story-data.js.");
process.exitCode = report.valid ? 0 : 1;
