## Summary

Add a complete, offline interactive fiction framework for the CCST9077 Final Project. Players can extract the repository and double-click `index.html`; there is no server, build, installation or internet requirement for playing.

The repository previously contained a short README and `Final Project Storyline.md`. The existing storyline is preserved byte-for-byte. Only explicitly labelled neutral placeholder scenes are used in the application; no formal narrative or unverified physics content has been authored or integrated.

## Implemented Features

- Responsive dark sci-fi interface with start, story and ending views, local SVG artwork and centralized replaceable UI copy.
- Branches, branch merging, a deliberate loop, arbitrary choice counts, two reachable endings and state-dependent options.
- Boolean/numeric state, declarative comparisons, hidden/disabled choices, set/add/decrement effects, history and visited nodes.
- Keyboard operation, managed scene focus, native confirmation dialogs and reduced-motion support.
- Autosave/Continue, full restart, clear save, safe version handling, exception-safe localStorage and JSON export/import.
- Save restoration replays history and rejects inconsistent state, targets, choice labels, visited nodes or versions without overwriting a live session.
- Readable story-data errors, reference/schema validation, unreachable-node and cycle warnings.

## Technical Architecture

HTML5, CSS3 and vanilla JavaScript, using ordered classic scripts compatible with `file://`. Story data, validation, engine, storage and UI are separate modules. The engine has no DOM or persistence dependency. Content uses data-driven conditions/effects without `eval`; DOM text rendering does not interpret story HTML.

There are no runtime dependencies, CDN assets, online fonts, remote APIs or fetch calls. Node.js is used only for developer validation/tests. Playwright is the sole direct development dependency and is pinned with a lockfile.

## File Structure

- `index.html`, `styles/main.css`, `assets/*.svg`: offline entry point and visual design.
- `src/story-data.js`: replaceable placeholder graph, initial state and optional science metadata.
- `src/story-validator.js`, `src/story-engine.js`: validation, branching, state and save verification.
- `src/storage.js`, `src/ui.js`, `src/app.js`: persistence, rendering and initialization.
- `src/ui-copy.js`: game name, labels, instructions and status text.
- `tests/`, `playwright.config.cjs`, `scripts/validate-story.cjs`: unit, static, browser and author validation checks.
- `README.md`, `docs/STORY_AUTHORING.md`, `docs/TESTING.md`: setup, copyable authoring examples, evidence and limits.

## Testing Performed

Executed locally on Windows with Node.js 24.19.0, Playwright 1.65.1 and Chrome 157.0.8103.79:

- `npm test`: **60 passed, 0 failed**.
- `npm run validate`: passed, with one expected warning for the intentional placeholder loop.
- `npm run test:browser`: **24 passed, 0 failed**, across desktop, tablet and mobile emulation, plus a 320px overflow check.
- Actual `file://` entry point tested in offline browser contexts, with zero HTTP(S) requests from the main route test.
- All placeholder choices, both endings, state/guards, restart, history, refresh/reopened-page saves, export/import, incompatible/corrupt saves and denied/full storage exercised.
- Invalid story diagnostics, keyboard focus and reduced-motion behavior checked.
- Start/story/ending screenshots generated at all three sizes; desktop/mobile captures visually inspected.
- Full authoring-guide example validated and both ending routes executed.
- Existing storyline hash verified unchanged. No user browser profile used.

See `docs/TESTING.md` for reproducible commands and scope.

## Local Run Instructions

Download this PR branch as a ZIP and extract the entire folder. On Windows, double-click `index.html` in File Explorer; on macOS, double-click it in Finder or choose Open With a modern browser. Keep `assets/`, `styles/` and `src/` beside `index.html`. No npm command or server is needed to play.

Developers can run `npm test` and `npm run validate` immediately with Node.js 20+. For browser tests, run `npm ci` and `npm run test:browser` with Chrome installed; alternative Chromium setup is documented.

## Known Limitations

- `file://` storage differs by browser and folder path; portable JSON export/import is provided. No cloud sync exists.
- Actual execution verified in Windows Chrome; Safari, Firefox, macOS and physical mobile devices remain manual checks. Emulation is not a physical-device or full accessibility audit.
- Conditions use simple AND comparisons, and reachability checks ignore state satisfiability. Plain-text story rendering only.
- Save versions must match; story edits may require a fresh game. Sessions are capped at 5,000 choices, imported files at 1 MiB.
- Science metadata is reserved and validated but has no dedicated display panel yet.

## Remaining Story Content TODOs

- Team-approved game title, introduction, scenes, dialogue, choices and endings.
- Review and map the existing storyline into the node graph.
- Verified scientific explanations and course references in `metadata.scienceNote` and `metadata.lectureReference`.
- Replace the demo graph, increment the story version, update route tests and play through every final route.

This PR targets `main` and is intended for review only; do not merge automatically.
