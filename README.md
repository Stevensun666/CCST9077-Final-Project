# CCST9077 — Offline Interactive Story

## Project Overview

A browser-based interactive fiction framework for the University of Hong Kong's CCST9077 Final Project. Open `index.html` directly to play, even without an internet connection. There is no build step, backend, player account, or runtime dependency.

**This release is a technical framework with explicitly labelled placeholder content.** The final sci-fi narrative, characters, endings and verified scientific explanations are still team content TODOs. The existing `Final Project Storyline.md` is preserved unchanged as a team reference and is not loaded into the game.

## Features

- Dark, responsive sci-fi reading interface, start screen, ending screen and collapsible session log.
- Separate node-based story engine: branching, merging, loops, arbitrary choice counts and multiple endings.
- Boolean and numeric state, declarative conditions, hidden/disabled choices and set/add effects, without `eval`.
- Choice history, visited nodes and complete restart, with keyboard focus and reduced-motion support.
- Autosave, Continue, clear save, version checks, and JSON save export/import.
- Safe fallback when browser storage is denied or full. Damaged/incompatible saves are retained until the player explicitly resets or clears them.
- Story validation with readable errors, plus reachability and intentional-loop warnings.
- All artwork, scripts, fonts (system fonts) and styles work locally. No network calls are required.

## How to Play Locally

1. On GitHub, select **Code → Download ZIP** from the branch containing this framework (or clone the repository).
2. Extract the **entire** ZIP. Keep `index.html`, `assets/`, `styles/` and `src/` together. Those are all the files the player needs; tests, docs and Node.js are optional for players.
3. **Windows:** open the extracted folder in File Explorer and double-click `index.html`. Use **Open with → Chrome / Edge / Firefox** if HTML files are not associated with a browser.
4. **macOS:** open the extracted folder in Finder and double-click `index.html`, or use **Open With** to select a modern desktop browser.
5. Choose **Start New Game**, read the placeholder scenes, and choose a route. **Continue** is available when valid progress exists. Refreshing returns to the start screen; Continue restores the saved scene.

No `npm install`, development server or internet connection is needed to play. Do not open `index.html` from inside the unextracted ZIP. Browser policies for `file://` storage differ: if autosave is unavailable, use **Export save**, then **Import save** when returning. Moving the folder or switching browsers can make a browser save inaccessible; export before moving.

Restart replaces the current session after confirmation. Clear saved progress removes the browser copy; an already open session remains playable and its next choice autosaves again. Home allows returning to the current in-memory session even when storage is unavailable. Exported JSON files contain decisions and variables, not credentials or account information.

## Project Structure

```text
index.html                      Direct-open game entry point
assets/mark.svg, paths.svg       Local vector artwork
styles/main.css                 Responsive layout and transitions
src/ui-copy.js                  Replaceable game title and application UI text
src/story-data.js               All placeholder story nodes, state and choices
src/story-validator.js          Schema checks, references and graph warnings
src/story-engine.js             State, transitions and verified save restoration
src/storage.js                  Exception-safe localStorage adapter
src/ui.js                       DOM rendering, focus and confirmation dialogs
src/app.js                      Initialization and event/storage coordination
scripts/validate-story.cjs      Developer story validation command
tests/*.test.cjs                Dependency-free Node.js unit/static tests
tests/browser/*.spec.cjs        Real file:// browser acceptance tests
playwright.config.cjs           Desktop, tablet and mobile viewport projects
docs/STORY_AUTHORING.md         Team authoring guide with copyable examples
docs/TESTING.md                 Test commands, evidence and coverage limits
PR_DESCRIPTION.md               Review description for this framework change
Final Project Storyline.md      Existing team reference, preserved unchanged
```

Classic deferred scripts load in order and expose small browser globals. Engine, validator, storage and story data also export CommonJS interfaces for Node.js testing. Story decisions and rules live in data, and the engine has no DOM or storage dependency. Story text is rendered as plain text, never HTML.

## How to Edit the Story

Edit **`src/story-data.js`** to change scenes, choices, state, conditions and endings. You do not need to edit the engine or UI. Read [the team authoring guide](docs/STORY_AUTHORING.md) for examples and validation instructions.

Edit `src/ui-copy.js` to replace the temporary game name, subtitle, About text or application labels. The JavaScript-disabled fallback and HTML metadata are in `index.html`. Optional `metadata.scienceNote` and `metadata.lectureReference` fields are reserved for reviewed team material; this release does not render a science-note panel.

## How to Run Tests

Developers need **Node.js 20 or later**. From the repository directory:

```sh
npm test
npm run validate
```

These commands use only built-in Node.js modules; no install is necessary for them. The placeholder graph intentionally contains a loop, so validation reports one warning and exits successfully.

For browser tests, install development dependencies and have Google Chrome installed:

```sh
npm ci
npm run test:browser
```

The tests launch Chrome, open the actual `file://` entry point, set the browser context offline, and test three viewport sizes. Screenshots go to ignored `artifacts/`, with failure evidence in `test-results/`. There is no test web server. For machines without Chrome, see [TESTING.md](docs/TESTING.md) for Playwright Chromium setup.

## Known Limitations

- Formal narrative and verified science content have not been integrated. Placeholder labels remain visible deliberately.
- `file://` browser storage is browser/path-specific and is not guaranteed. Export/import provides portable saves; no cloud sync exists.
- Saves must match the story ID, story version and save schema version. Restoration replays history; changing choices, labels or rules can invalidate existing saves. Bump the story version for published content changes.
- Conditions are an AND list of simple boolean/numeric comparisons. There is no arbitrary scripting, inventory UI, rich-text/Markdown renderer, or OR/grouped-expression editor. Authors can model more complex routes with extra nodes/flags.
- Structural reachability checks ignore conditions; they cannot prove a state-dependent path is satisfiable. If no choices are available, the interface reports the problem and offers Restart.
- Sessions are limited to 5,000 choices. Imported files must be at most 1 MiB. Use short intentional loops.
- Browser automation was performed on Windows in Chrome with desktop/tablet/mobile emulation. Safari, Firefox, actual mobile devices and macOS have not been manually verified.

## Future Development

Replace placeholder scenes and endings with the team's approved narrative; review scientific claims against course material; add reviewed science notes and lecture references; add a science-note display if desired; and run cross-browser/device checks. The original storyline document is a reference for this work, not an automatically approved or imported script.
